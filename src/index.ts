import { Hono } from 'hono'
import { Env } from './config/env'
import { handleLineEvent } from './bot/handler'

const app = new Hono<{ Bindings: Env }>()

app.get('/', (c) => {
    return c.text('LINE Bot to NotebookLM Agent is active!')
})

app.post('/webhook', async (c) => {
    const signature = c.req.header('x-line-signature')
    if (!signature) {
        return c.text('Bad Request: Missing Signature', 400)
    }

    const body = await c.req.text()

    // 這裡之後可以加入 LINE 的 Signature 驗證邏輯
    // 為了效能與邊緣運算相容，可以使用 Web Crypto API 來驗證 HMAC

    try {
        const data = JSON.parse(body)
        const events = data.events || []

        // 平行處理所有事件
        await Promise.all(events.map((event: any) => handleLineEvent(event, c.env)))

        return c.text('OK')
    } catch (err) {
        console.error('Error handling webhook:', err)
        return c.text('Internal Server Error', 500)
    }
})

export default app
