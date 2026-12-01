# Installer options

All options and environment variables of `install.sh`. For `install.ps1` on Windows, see [Install on macOS or Windows](./install-macos-windows.md#options-of-installps1). To see the short list on the server, run:

```sh
bash install.sh --help
```

## Usage

```sh
sudo bash install.sh [domain] [options]
```

`domain` is the public address, for example `zerodot.example.com`. If you do not give it, the script asks. Give the name without `https://` and without a port. If you give an IP address, the script asks if it must use sslip.io or plain HTTP.

## Options

| Option                       | What it does                                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `--no-domain`                | No domain: use `<server-ip>.sslip.io`, with HTTPS. Needs ports 80 and 443.                                     |
| `--ip`                       | No domain: use the server IP over plain HTTP. For tests or a private network only.                            |
| `--local`                    | Only this computer: `http://localhost:PORT`. No proxy. Nothing open to the network. Docker mode only. The default on macOS. Also available on Linux. |
| `--docker`                   | Run with Docker Compose. This is the default.                                                                  |
| `--native`                   | Run without Docker: systemd services, Postgres and Valkey on the server. Linux only.                           |
| `--proxy caddy`              | Caddy serves HTTPS. The default when ports 80 and 443 are free, or when Caddy has them.                        |
| `--proxy nginx`              | nginx serves HTTPS. certbot gets the certificate. Linux only.                                                  |
| `--proxy cloudflared`        | A Cloudflare Tunnel serves HTTPS. No port is opened.                                                           |
| `--proxy none`               | The script changes no proxy. It prints the upstream address.                                                   |
| `--no-proxy`                 | Same as `--proxy none`.                                                                                        |
| `--postgres docker`          | Docker mode: use an own Postgres 17 container. This is the default.                                            |
| `--postgres host`            | Docker mode: use Postgres on this server (13 or newer). The script makes a new database and user.              |
| `--valkey docker`            | Docker mode: use an own Valkey 8 container. This is the default.                                               |
| `--valkey host`              | Docker mode: use Valkey or Redis on this server, on port 6379. The script uses a free database number.         |
| `--update`                   | Update an install that exists. Skips the question.                                                             |
| `--new`                      | Set up another instance. Skips the question.                                                                   |
| `--name NAME`                | Name of the instance. Default: `zerodot`. Used for the folder, the services and the database.                  |
| `--dir PATH`                 | Folder for the code. Default: `/var/www/NAME` (macOS: `~/NAME`). The folder must be empty or not exist.                          |
| `--swap`, `--no-swap`        | Add 3 GB of swap when RAM is low and there is no swap. Default: yes.                                           |
| `--firewall`, `--no-firewall`| Open ports 80 and 443 in ufw or firewalld (Caddy and nginx only). Default: yes.                                |
| `--certbot`, `--no-certbot`  | nginx: get a certificate from Let's Encrypt. Default: yes.                                                     |
| `--check`                    | Look at the server and show what would happen. Changes nothing. Does not need `root`.                          |
| `-y`, `--yes`                | Ask nothing. Use the default answers.                                                                          |
| `--allow-host-changes`       | With `--yes`: let the script change shared settings. See [What the installer does not change](./installer-safety.md#shared-services). |
| `--no-tui`                   | Ask plain questions, not dialog screens.                                                                       |
| `-h`, `--help`               | Show the help text.                                                                                            |

`--postgres` and `--valkey` take `docker` or `host`. `docker` is for Docker mode only: with `--native`, the script stops. For another server, set `DATABASE_URL` or `VALKEY_URL`, or pick "Another Postgres" in the menu.

## Environment variables

Set them before the command. Example:

```sh
sudo CERTBOT_EMAIL=admin@example.com bash install.sh zerodot.example.com --proxy nginx
```

| Variable               | What it does                                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `DATABASE_URL`         | Use this Postgres. The script does not make a database. Both modes. See [Databases](./databases.md#external-or-managed-database). |
| `VALKEY_URL`           | Use this Valkey or Redis. The script does not install one. Both modes.                                                         |
| `ZERODOT_TUNNEL_TOKEN` | The token of a Cloudflare Tunnel (`--proxy cloudflared`). Without it, the script asks for it.                                  |
| `CERTBOT_EMAIL`        | Email for Let's Encrypt (`--proxy nginx`). Let's Encrypt sends expiry warnings to it. Optional.                                |
| `ZERODOT_REPO`         | Git address of the code. Default: `https://github.com/zerodot-io/zerodot.git`.                                                 |
| `ZERODOT_BRANCH`       | Branch to install. Default: the default branch of the repository.                                                              |
| `ZERODOT_DIR`          | Same as `--dir`.                                                                                                               |
| `ZERODOT_PORT`         | Docker mode: the local port of the app (`127.0.0.1:PORT`). Default: the first free port from 3000.                            |

### Settings in .env

These values are not options of the script. They are in the `.env` file of the install. Change them, then run `docker compose up -d` (Docker mode) or restart the services (native mode).

| Variable                 | What it does                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `ZERODOT_VERSION`        | Docker mode: the image tag. Default `latest`. Example: `0.1.0`.                      |
| `ZERODOT_DB_PASSWORD`    | Docker mode: the password of the Postgres container. Set at the first start only.    |
| `ZERODOT_VALKEY_PASSWORD`| Docker mode: the password of the Valkey container.                                   |
| `ZERODOT_DB_MAX_CONNECTIONS` | Docker mode: `max_connections` of the Postgres container. Default 200.           |
| `WORKER_REPLICAS`        | Docker mode: the number of worker containers.                                        |
| `SANDBOX_REPLICAS`       | Docker mode: the number of sandbox containers.                                       |
| `ZERODOT_WORKER_CONCURRENCY` | The number of runs that one worker runs at the same time. Default 20.            |
| `ZERODOT_SIGNUP_DISABLED`| `true` locks public signup off.                                                      |

The file `.env.example` in the code lists all settings, with a comment for each.

## Files that the script writes

| File                                   | What it holds                                                                     |
| -------------------------------------- | --------------------------------------------------------------------------------- |
| `<install folder>/.env`                | Settings and secrets. Mode `600` (Docker) or `640`, owner `root:NAME` (native).   |
| `<install folder>/.zerodot-install`    | The choices of the first run: mode, name, domain, scheme (`https` or `http`), proxy, database place, ports. |
| `<install folder>/docker-compose.override.yml` | Docker mode: port, database place, tunnel. The script writes it again at each run. Your edits are lost. |
| `/etc/systemd/system/NAME-*.service`   | Native mode: the four services.                                                   |
| `/var/log/zerodot-install.log`         | Each change, with the time. macOS: `~/Library/Logs/zerodot-install.log`.          |
| `/run/zerodot-install.lock`            | Lock: one run at a time.                                                          |

## Examples

Docker mode, Caddy, no questions:

```sh
sudo bash install.sh zerodot.example.com --docker --proxy caddy --yes
```

Native mode with nginx:

```sh
sudo CERTBOT_EMAIL=admin@example.com bash install.sh zerodot.example.com --native --proxy nginx
```

Docker mode with Postgres and Valkey on the server:

```sh
sudo bash install.sh zerodot.example.com --docker --postgres host --valkey host
```

Cloudflare Tunnel:

```sh
sudo ZERODOT_TUNNEL_TOKEN='<token>' bash install.sh zerodot.example.com --proxy cloudflared
```

A managed database:

```sh
sudo DATABASE_URL='postgres://user:pass@db.example.com:5432/zerodot?sslmode=require' \
  VALKEY_URL='redis://:pass@cache.example.com:6379/0' \
  bash install.sh zerodot.example.com --docker
```

A second instance:

```sh
sudo bash install.sh staging.example.com --new --name zerodot-staging
```

No domain, HTTPS on sslip.io:

```sh
sudo bash install.sh --no-domain --yes
```

No domain, plain HTTP, for a test:

```sh
sudo bash install.sh --ip --proxy caddy --yes
```

nginx without certbot (you add the certificate):

```sh
sudo bash install.sh zerodot.example.com --proxy nginx --no-certbot
```

Only this computer (macOS, no `sudo`):

```sh
bash install.sh --local --yes
```

Install a branch:

```sh
sudo ZERODOT_BRANCH=next bash install.sh zerodot.example.com
```
