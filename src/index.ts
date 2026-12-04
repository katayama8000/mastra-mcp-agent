import { createAgent } from "./agent.js"
import { hasServers, mcp } from "./mcp.js"

const prompt = process.argv.slice(2).join(" ")
if (!prompt) {
  console.error('Usage: pnpm start "<what to ask the agent>"')
  process.exit(1)
}
if (!hasServers) {
  console.error("No MCP server is configured. Copy .env.example to .env and fill it in.")
  process.exit(1)
}

try {
  const tools = await mcp.listTools()
  console.error(`MCP tools: ${Object.keys(tools).length}`)

  const agent = createAgent(tools)
  const result = await agent.generate(prompt, {maxSteps: 10})
  console.log(result.text)
} finally {
  await mcp.disconnect()
}
