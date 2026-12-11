# Deploying to a VPS (quoteasily.com + app.quoteasily.com)

One server runs everything with Docker Compose (`deploy/` at the repo root):

```
Internet ─▶ Caddy :80/:443 (automatic Let's Encrypt HTTPS)
             ├─ quoteasily.com      ─▶ web  (marketing site, Next 16 standalone)
             ├─ www.quoteasily.com  ─▶ 301 to quoteasily.com
             └─ app.quoteasily.com  ─▶ app  (SaaS, Next 15 standalone)
                                       /uploads/* served by Caddy from the uploads volume
             app ─▶ mongo (MongoDB 8, private network only, data in a volume)
```

## 1. Server
- Ubuntu 24.04 LTS, at least 2 vCPU / 4 GB RAM (builds run on the server), 40 GB disk.
- Create a non-root user with sudo and SSH-key login; disable password SSH.
- Install Docker Engine and the Compose plugin (docs.docker.com/engine/install/ubuntu), then add the user to the `docker` group.
- Firewall: `sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw allow 443/udp && sudo ufw enable`. MongoDB is never published to the internet.
- Enable unattended security upgrades: `sudo apt install unattended-upgrades`.

## 2. DNS
A records (and AAAA if the VPS has IPv6) pointing to the server IP:
`quoteasily.com`, `www.quoteasily.com`, `app.quoteasily.com`. Wait until they resolve before the first deploy, so Caddy can get certificates.

## 3. First deploy
```bash
git clone <repo-url> ~/quoteasily.com && cd ~/quoteasily.com/deploy
cp .env.example .env
nano .env        # domains, ACME email, Mongo password (letters/digits), AUTH_SECRET (openssl rand -base64 32), Resend key
./deploy.sh      # pulls, builds both images, starts the stack, waits for the app health check
```
Check `https://quoteasily.com` and `https://app.quoteasily.com/api/health` (`{"ok":true}`).

## 4. Updates
`./deploy/deploy.sh` on the server: `git pull`, rebuild, restart with only seconds of downtime. Roll back with `git checkout <previous-commit> && ./deploy/deploy.sh`.

## 5. Services the app needs
- **Email (Resend):** verify the sending domain (SPF/DKIM DNS records), set `RESEND_API_KEY` and `EMAIL_FROM`.
- **Google login (optional):** OAuth client redirect URI `https://app.quoteasily.com/api/auth/callback/google`; set `GOOGLE_CLIENT_ID/SECRET`.
- **Uploads:** stored on the `uploads` volume by default. To use Cloudflare R2/S3 instead, fill the `S3_*` values (bucket with a public domain and CORS `PUT` from the app domain).
- **Payments:** none. The app never takes money (no Stripe); contractors record what their customers paid them.
- **Background jobs:** quote expiry and customer follow-up emails run hourly inside the app container (no cron needed). They need `RESEND_API_KEY` to send. Leave `JOBS_DISABLED` empty unless you run extra app replicas.

## 6. Database
- MongoDB indexes are created automatically when the app starts (Mongoose `autoIndex`). Indexes removed from schemas are not dropped automatically; drop them by hand in `mongosh` when needed.
- Shell access: `cd deploy && docker compose exec mongo mongosh -u "$MONGO_ROOT_USER" -p --authenticationDatabase admin quoteeasily`.
- Prefer MongoDB Atlas later? Set the app's `MONGODB_URI` to the Atlas string in `docker-compose.yml` and remove the `mongo` service.

## 7. Backups (do this on day one)
`deploy/backup.sh` dumps MongoDB and archives uploads into `deploy/backups/`, keeping 14 days. Add it to cron:
```
30 3 * * * /home/<user>/quoteasily.com/deploy/backup.sh >> /home/<user>/backup.log 2>&1
```
Copy backups off the server (rclone/rsync to another machine or bucket); a backup on the same disk is not a backup. Test a restore once (command in the script).

## 8. Operations
- Logs: `docker compose logs -f app` (or `web`, `caddy`, `mongo`).
- Status: `docker compose ps`. Containers restart automatically after crashes and reboots.
- Disk: `docker system df`; old images are pruned on every deploy.
- Rate limiting is in-memory, which is correct for this single-instance setup. If you ever run more than one app container, set `UPSTASH_REDIS_REST_URL/TOKEN`.

## 9. Smoke check after each deploy
Sign up, create a quote from a template, send it to yourself, open the link in a private window, accept it, and confirm the "accepted" email arrives.

## Security checklist
- `deploy/.env` is git-ignored; never commit it. Rotate `AUTH_SECRET` only if leaked (it signs out everyone).
- `DEV_FALLBACKS` must stay unset in production (it would write emails to disk instead of sending).
- Both sites send HSTS; the app and uploads send `X-Robots-Tag: noindex`.
