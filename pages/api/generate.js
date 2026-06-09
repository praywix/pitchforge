import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { sender, product, prospect, role, pain, tone, goal, context, variants } = req.body

  if (!sender || !product || !prospect || !pain) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const n = Math.min(parseInt(variants) || 1, 3)

  const prompt = `You are a world-class cold email copywriter known for getting reply rates above 20%.
Generate ${n} cold outreach email${n > 1 ? 's' : ''} with these details:

Sender name: ${sender}
Sender product/company: ${product}
Prospect company: ${prospect}
Prospect role: ${role || 'Decision Maker'}
Pain point solved: ${pain}
Tone: ${tone || 'Professional'}
Email goal: ${goal || 'Book a 15-min call'}
${context ? `Context about prospect: ${context}` : ''}

Rules:
- Under 110 words per email body
- Subject line under 8 words, curiosity-driven
- No "I hope this finds you well" or generic openers
- Open with something specific to their world or the pain
- One crystal-clear, low-friction CTA
- Sound like a sharp human, not a bot
- No bullet points in the email body

Respond ONLY with valid JSON in this exact shape, no markdown, no explanation:
{
  "emails": [
    { "subject": "...", "body": "..." }
  ]
}`

  try {
    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    })

    const raw = message.content[0].text.replace(/```json|```/g, '').trim()
    const parsed = JSON.parse(raw)
    return res.status(200).json(parsed)
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Generation failed. Check your API key.' })
  }
}
