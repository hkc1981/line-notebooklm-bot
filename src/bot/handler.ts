import { Env } from '../config/env'
import { appendToGoogleDoc } from '../services/notebooklm'

export async function handleLineEvent(event: any, env: Env) {
    // 我們目前先只擷取文字訊息，將其送入 NotebookLM (Google Docs)
    if (event.type !== 'message' || event.message.type !== 'text') {
        return;
    }

    const text = event.message.text
    const userId = event.source.userId

    // 將時間戳記轉換為台灣時間字串
    const timestamp = new Date(event.timestamp).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })
    const content = `[${timestamp}] 來自用戶 (${userId}) 的訊息：\n${text}\n\n`

    console.log('準備寫入 NotebookLM:', content)

    // 將內容寫入 Google Docs
    await appendToGoogleDoc(content, env)
}
