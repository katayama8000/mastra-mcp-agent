import { Agent } from "@mastra/core/agent"
import type { MCPClient } from "@mastra/mcp"

type McpTools = Awaited<ReturnType<MCPClient["listTools"]>>

// The agent runs on Claude and only has the tools the MCP servers give it.
export const createAgent = (tools: McpTools) =>
  new Agent({
    id: "backlog-agent",
    name: "Backlog agent",
    instructions:
      "You help the user with their Backlog projects. Use the MCP tools to look things up " +
      "instead of guessing, and say which tool a fact came from.",
    model: "anthropic/claude-opus-5-5",
    tools
  })
