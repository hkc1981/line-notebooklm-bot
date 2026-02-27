import { Hono } from 'hono'
import { Env } from './config/env'
import { handleLineEvent } from './bot/handler'
import { verifySignature } from './utils/signature'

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

    // 驗證 LINE 的 Signature (確保請求來自真實的 LINE 伺服器)
    const isValid = await verifySignature(body, signature, c.env.LINE_CHANNEL_SECRET)
    if (!isValid) {
        console.error('Signature validation failed')
        return c.text('Forbidden: Invalid Signature', 403)
    }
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
