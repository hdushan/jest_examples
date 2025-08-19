import OpenAI from 'openai'

let openaiClient

export default async function openAi(message) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not set')
  }
  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey })
  }
  const response = await openaiClient.responses.create({
    model: 'gpt-4o',
    input: [
      { role: 'developer', content: 'Talk like a news reporter' },
      { role: 'user', content: message }
    ]
  })

  return response.output_text
}
