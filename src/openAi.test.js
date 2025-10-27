// Mock the OpenAI SDK to avoid real network calls
jest.mock('openai', () => {
  return {
    __esModule: true,
    default: jest.fn().mockImplementation(() => ({
      responses: {
        create: jest.fn().mockResolvedValue({ output_text: 'Jupiter' })
      }
    }))
  }
})

test('simple query', async () => {
  process.env.OPENAI_API_KEY = 'test-key'
  const { default: openAi } = await import('./openAi')
  await expect(
    openAi('In one word, which is the largest planet?')
  ).resolves.toMatch(/Jupiter/i)
})
