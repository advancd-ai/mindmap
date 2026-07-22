#!/bin/sh
set -e
# Generate runtime-config.js from container environment (Compose / Kubernetes).
# Same variable names as Vite for consistency.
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

exec nginx -g 'daemon off;'
