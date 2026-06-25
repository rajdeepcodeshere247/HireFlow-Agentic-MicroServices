# EC2 Setup (Free Tier)

1. Launch Ubuntu 22.04 `t2.micro`/`t3.micro` instance.
2. Open ports 22, 80, 443, and service ports (temporarily for testing).
3. Install Docker + Compose plugin.
4. Clone repo and configure `.env` from `.env.example`.
5. Run `docker compose up -d --build`.
6. Put Nginx in front of gateway and enable TLS (Let's Encrypt).
