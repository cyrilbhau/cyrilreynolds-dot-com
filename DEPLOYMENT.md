# Website Deployment (Dokku + GitHub Actions)

## 1) Create Dokku app on Pi

```bash
cd /home/cyrilbhau/bhaumelab/dokku
sudo ./create-app.sh website 8080 cyrilreynolds.com cyrilreynolds.com
```

## 2) Configure domain routing

### Cloudflare DNS

Create these proxied records:

- `A` record: `cyrilreynolds.com` -> Cloudflare proxied
- `CNAME` record: `www` -> `cyrilreynolds.com` (proxied)

### Cloudflare Tunnel public hostnames

Route both hostnames to Caddy on the Pi:

- `cyrilreynolds.com` -> `http://caddy:80`
- `www.cyrilreynolds.com` -> `http://caddy:80`

### Caddy route

Add explicit blocks to `/home/cyrilbhau/bhaumelab/caddy/Caddyfile`:

```caddy
http://cyrilreynolds.com {
  reverse_proxy 127.0.0.1:8080
}

http://www.cyrilreynolds.com {
  redir https://cyrilreynolds.com{uri} 308
}
```

Reload Caddy:

```bash
cd /home/cyrilbhau/bhaumelab
docker compose up -d caddy
```

## 3) Configure GitHub Actions secrets/vars

Repository variables:

- `DOKKU_HOST` => your Dokku host DNS (for example `dokku.cyrilreynolds.com`)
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

Then still commit and push to `main` so GitHub remains source of truth.

## 6) Verify

```bash
curl -I https://cyrilreynolds.com/
curl -I https://www.cyrilreynolds.com/
```

Also verify app status on Pi:

```bash
sudo dokku ps:report website
```
