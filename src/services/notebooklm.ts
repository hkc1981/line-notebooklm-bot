import { Env } from '../config/env'

export async function appendToGoogleDoc(text: string, env: Env) {
    if (!env.GOOGLE_DOCS_ID) {
        console.warn('未設定 GOOGLE_DOCS_ID，跳過寫入。');
        return;
    }

    /* 
    為了在 Cloudflare Workers (無伺服器環境) 中執行：
    1. 需要自行實作 JWT 簽章並換取 Google OAuth Access Token
    2. 使用 fetch API 呼叫 Google Docs API (docs.googleapis.com)
    
    這個部分牽涉到 Web Crypto API 產生 RSA JWT 簽名，
    如果您決定自己整合或由 Google Apps Script 中繼，這將是呼叫的核心邏輯。
    */

    console.log(`(模擬) 成功將以下文字寫入 Google Doc [${env.GOOGLE_DOCS_ID}]:\n${text}`);

    // 偽代碼
    // const token = await getGoogleAccessToken(env.GOOGLE_CLIENT_EMAIL, env.GOOGLE_PRIVATE_KEY)
    // await fetch(`https://docs.googleapis.com/v1/documents/${env.GOOGLE_DOCS_ID}:batchUpdate`, { ... })
}
