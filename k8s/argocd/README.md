# Argo CD GitOps for Open Mindmap

## Layout

```text
k8s/
├── argocd/
│   ├── application.yaml      # Argo CD Application → overlays/production
│   ├── project.yaml          # AppProject
│   ├── root-application.yaml # optional app-of-apps entry
│   └── README.md
├── base/                     # shared manifests (GHCR images)
└── overlays/
    └── production/           # env-specific patches (hosts, image tags)
```

## Prerequisites

1. Argo CD installed in cluster (`argocd` namespace)
2. Ingress controller (nginx) + optional cert-manager
3. GHCR pull secret in `mindmap` namespace
4. App secrets (`mindmap-secrets`) — not stored in git

## One-time bootstrap

```bash
# 1) Create namespace early (optional; Argo can CreateNamespace)
kubectl create namespace mindmap

# 2) GHCR pull secret (private packages)
kubectl create secret docker-registry ghcr-secret \
  --docker-server=ghcr.io \
  --docker-username=YOUR_GITHUB_USER \
  --docker-password=YOUR_GHCR_TOKEN \
  -n mindmap

# 3) Application secrets
kubectl create secret generic mindmap-secrets \
  --from-literal=GOOGLE_CLIENT_ID=... \
  --from-literal=GOOGLE_CLIENT_SECRET=... \
  --from-literal=GOOGLE_REDIRECT_URI=https://mindmap.example.com/auth/google/callback \
  --from-literal=GITHUB_TOKEN=ghp_... \
  --from-literal=GITHUB_OWNER=... \
  --from-literal=REDIS_PASSWORD= \
  -n mindmap

# 4) Register Argo CD project + app
kubectl apply -f k8s/argocd/project.yaml
kubectl apply -f k8s/argocd/application.yaml
```

Or:

```bash
argocd app create mindmap \
  --repo https://github.com/advancd-ai/mindmap.git \
  --path k8s/overlays/production \
  --dest-server https://kubernetes.default.svc \
  --dest-namespace mindmap \
  --project mindmap \
  --sync-policy automated \
  --auto-prune \
  --self-heal
```

## Customize production

Edit before first sync:

- `k8s/overlays/production/configmap-patch.yaml` — `FRONTEND_URL`, `API_URL`, `CORS_ORIGIN`
- `k8s/overlays/production/ingress-patch.yaml` — hosts / TLS
- `k8s/overlays/production/kustomization.yaml` — pin image tags (e.g. `sha-xxxxxx` from GHCR)

```yaml
images:
  - name: ghcr.io/advancd-ai/mindmap-api
    newTag: sha-fd82bf4
  - name: ghcr.io/advancd-ai/mindmap-frontend
    newTag: sha-fd82bf4
```

## Local preview

```bash
kubectl kustomize k8s/overlays/production
# or
kustomize build k8s/overlays/production
```

## Sync flow

1. CI builds/pushes images to `ghcr.io/advancd-ai/mindmap-*` (`.github/workflows/docker-publish.yml`)
2. Commit image tag / config changes to `main`
3. Argo CD auto-syncs `k8s/overlays/production` into `mindmap` namespace

## Notes

- Secrets are **out of band** (`secrets.yaml.example` only). Prefer Sealed Secrets / External Secrets later.
- `imagePullSecrets: ghcr-secret` is required if GHCR packages are private.
- Legacy manifests remain under `deployment/kubernetes/` for reference; GitOps source of truth is `k8s/`.
