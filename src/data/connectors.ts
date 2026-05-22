export interface ConnectorGroup {
  group: string
  items: readonly string[]
}

export const CONNECTOR_GROUPS: readonly ConnectorGroup[] = [
  {
    group: 'Frameworks',
    items: ['express', 'fastify', 'nestjs', 'next.js', 'vercel-ai'],
  },
  {
    group: 'LLM providers',
    items: [
      'openai',
      'anthropic',
      'google-genai',
      'ollama',
      'huggingface',
      'mistral (via openai)',
    ],
  },
  {
    group: 'Agent frameworks',
    items: ['langchain', 'llamaindex', 'mastra', 'genkit', 'openai-agents', 'elizaos', 'copilotkit'],
  },
  {
    group: 'RAG & vector',
    items: ['chroma', 'pinecone', 'qdrant', 'weaviate'],
  },
  {
    group: 'MCP & misc',
    items: ['mcp', 'logger', 'openclaw-adapter'],
  },
] as const

export const CONNECTOR_TOTAL = CONNECTOR_GROUPS.reduce(
  (acc, g) => acc + g.items.length,
  0,
)
