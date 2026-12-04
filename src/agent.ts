import { Agent } from "@mastra/core/agent"
import type { MCPClient } from "@mastra/mcp"

type McpTools = Awaited<ReturnType<MCPClient["listTools"]>>

// Any model Mastra's model router knows, as "provider/model" (e.g. openai/gpt-5,
// google/gemini-2.5-pro). The provider's API key is read from its usual env var.
const model = process.env.MODEL ?? "anthropic/claude-opus-5-5"

// The agent only has the tools the MCP servers give it.
export const createAgent = (tools: McpTools) =>
  new Agent({
    id: "backlog-agent",
    name: "Backlog agent",
    instructions:
      "You help the user with their Backlog projects. Use the MCP tools to look things up " +
      "instead of guessing, and say which tool a fact came from.",
    model,
    tools
  })
