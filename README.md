# LINE to NotebookLM Bot (Free Architecture)

這個專案是一個以 TypeScript 打造的 LINE 機器人，專門部署在 **Cloudflare Workers** 上，透過 GitHub Actions 達成自動化原始碼控制與免費零延遲的無伺服器架構。

## 特色
* **完全免費**: 利用 Cloudflare Workers 的免費額度（每日十萬次請求）及 GitHub Actions。
* **極速回應**: 採用邊緣運算框架 [Hono](https://hono.dev/)，具備零冷啟動延遲的特性，確保 LINE Webhook 快速反應。
* **自動部署**: 只要將更改 Push 到 `main` 分支，GitHub Actions 就會自動部署最新版本。

## 環境設定 (Secret Variables)

由於 Cloudflare Workers 不建議將機敏資料放在 `.env` 或 `wrangler.toml` 中，請透過以下指令將變數存入 Cloudflare (或透過 Cloudflare Dashboard 設定)：

1. 安裝環境依賴：
   ```bash
   npm install
   ```

2. 登入 Cloudflare：
   ```bash
   npx wrangler login
   ```

3. 設定機敏環境變數 (請替換為您真實的值)：
   ```bash
   npx wrangler secret put LINE_CHANNEL_SECRET
   npx wrangler secret put LINE_CHANNEL_ACCESS_TOKEN
   npx wrangler secret put GOOGLE_DOCS_ID
   npx wrangler secret put GOOGLE_CLIENT_EMAIL
   npx wrangler secret put GOOGLE_PRIVATE_KEY
   ```

## 本地開發測試

執行以下指令啟動本地測試環境 (將啟動於 localhost:8787)：
```bash
npm run dev
```

## GitHub 自動部署設定

如果您已經 Fork/Clone 此專案至 GitHub，請至 **Settings > Secrets and variables > Actions** 中，新增以下 Secret 讓 CI/CD 能夠運作：
* `CLOUDFLARE_API_TOKEN`: 取得自 Cloudflare User API Token (需包含 Edit Cloudflare Workers 權限)。

部署完成後，將 Cloudflare 提供的 Worker 網址（例如 `https://line-notebooklm-bot.<username>.workers.dev/webhook`）貼回您的 LINE Developer Console 即可運作！
