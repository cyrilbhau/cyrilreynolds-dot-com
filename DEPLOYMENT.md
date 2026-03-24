# Website Deployment (Dokku + GitHub Actions)

## 1) Create Dokku app on Pi

```bash
cd /home/cyrilbhau/bhaumelab/dokku
sudo ./create-app.sh website 8080 reyncorp.xyz nyx.reyncorp.xyz
```

## 2) Add Caddy route

Append `infra/caddy-snippet.caddy` route blocks to your active:

- `/home/cyrilbhau/bhaumelab/caddy/Caddyfile`

Then reload Caddy:

```bash
cd /home/cyrilbhau/bhaumelab
docker compose up -d caddy
```

## 3) Configure repo variables and secret

Repository variables:

- `DOKKU_HOST` => `dokku.nyx.reyncorp.xyz`
- `DOKKU_APP` => `website`

Repository secret:

- `DOKKU_SSH_PRIVATE_KEY` => private key with deploy access

## 4) CI workflows

- `.github/workflows/image.yml` builds and pushes ARM64 image to GHCR on every `main` push.
- `.github/workflows/deploy.yml` runs `npm run build` checks and deploys to Dokku on every `main` push.

This enforces one release path and avoids local/remote drift.

## 5) Local Pi image build fallback

If you are coding directly on the Pi and need a local image before pushing:

```bash
docker build -t website:local .
```

You should still commit and push to `main` so GitHub remains source of truth.

## 6) Verify

```bash
curl -I https://website.nyx.reyncorp.xyz/
```

Also verify app status on Pi:

```bash
sudo dokku ps:report website
```
