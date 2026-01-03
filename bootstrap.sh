#!/usr/bin/env bash
set -e

echo "🚀 Bootstrapping trading bot instance"

# ─────────────────────────────
# 1. Update system
# ─────────────────────────────
sudo apt update -y
sudo apt upgrade -y

# ─────────────────────────────
# 2. Install system dependencies
# ─────────────────────────────
sudo apt install -y \
  git \
  curl \
  build-essential \
  redis-server

# ─────────────────────────────
# 3. Enable Redis
# ─────────────────────────────
sudo systemctl enable redis-server
sudo systemctl start redis-server

# ─────────────────────────────
# 4. Install NVM + Node
# ─────────────────────────────
export NVM_DIR="$HOME/.nvm"
if [ ! -d "$NVM_DIR" ]; then
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
fi

source "$NVM_DIR/nvm.sh"

nvm install 20
nvm use 20
nvm alias default 20

# ─────────────────────────────
# 5. Clone repo
# ─────────────────────────────
mkdir -p ~/koushik
cd ~/koushik

if [ ! -d "trading-bot" ]; then
  git clone git@github.com:koushikreddy510/trading-bot.git
fi

cd trading-bot

# ─────────────────────────────
# 6. Install npm deps
# ─────────────────────────────
npm install

echo "✅ Bootstrap complete"
echo "👉 Next steps:"
echo "   1. Create .env"
echo "   2. npm run dev"

# chmod +x bootstrap.sh
# add ssh key to github later if needed