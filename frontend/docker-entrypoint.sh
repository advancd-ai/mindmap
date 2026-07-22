#!/bin/sh
set -e
# Generate runtime-config.js from container environment (Compose / Kubernetes).
HTML_DIR=/usr/share/nginx/html
{
  printf 'window.__RUNTIME_CONFIG__ = '
  jq -n \
    --arg url "${VITE_API_URL:-}" \
    --arg ads "${VITE_ADSENSE_ENABLED:-true}" \
    --arg ver "${VITE_APP_VERSION:-}" \
    --arg sha "${VITE_GIT_SHA:-}" \
    --arg built "${VITE_BUILD_TIME:-}" \
    '{
      VITE_API_URL: $url,
      VITE_ADSENSE_ENABLED: $ads,
      VITE_APP_VERSION: $ver,
      VITE_GIT_SHA: $sha,
      VITE_BUILD_TIME: $built
    }'
  printf ';\n'
} >"$HTML_DIR/runtime-config.js"

# Optional same-origin /api proxy for Docker Compose (API_UPSTREAM=api:8787).
# Leave unset in Kubernetes — hardcoded "api" would crash nginx at start
# (host not found). Route /api via Ingress/Gateway to mindmap-api-service instead.
if [ -n "${API_UPSTREAM:-}" ] && ! grep -q 'location /api/' /etc/nginx/conf.d/default.conf; then
  RESOLVER="$(awk '/^nameserver/{print $2; exit}' /etc/resolv.conf)"
  if [ -z "$RESOLVER" ]; then
    RESOLVER="127.0.0.11"
  fi
  awk -v upstream="$API_UPSTREAM" -v resolver="$RESOLVER" '
    /# Optional \/api\/ reverse-proxy/ {
      print
      print "    # Enabled because API_UPSTREAM is set (runtime DNS via resolver)"
      print "    resolver " resolver " valid=10s ipv6=off;"
      print "    location /api/ {"
      print "        set $mindmap_api_upstream \"" upstream "\";"
      print "        proxy_pass http://$mindmap_api_upstream/;"
      print "        proxy_http_version 1.1;"
      print "        proxy_set_header Host $host;"
      print "        proxy_set_header X-Real-IP $remote_addr;"
      print "        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;"
      print "        proxy_set_header X-Forwarded-Proto $scheme;"
      print "        proxy_set_header Authorization $http_authorization;"
      print "        client_max_body_size 50m;"
      print "    }"
      print ""
      next
    }
    { print }
  ' /etc/nginx/conf.d/default.conf >/tmp/default.conf \
    && mv /tmp/default.conf /etc/nginx/conf.d/default.conf
fi

exec nginx -g 'daemon off;'
