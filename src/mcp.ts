import { MCPClient } from "@mastra/mcp"

// The MCP servers the agent can use. Each key becomes the prefix of its tools'
// names, e.g. backlog_get_issue.
const servers: ConstructorParameters<typeof MCPClient>[0]["servers"] = {}

if (process.env.BACKLOG_DOMAIN && process.env.BACKLOG_API_KEY) {
  servers.backlog = {
    command: "npx",
    args: ["-y", "backlog-mcp-server"],
    env: {
      BACKLOG_DOMAIN: process.env.BACKLOG_DOMAIN,
      BACKLOG_API_KEY: process.env.BACKLOG_API_KEY
    }
  }
}

if (process.env.MCP_URL) {
  servers.remote = {
    url: new URL(process.env.MCP_URL),
    requestInit: process.env.MCP_AUTHORIZATION
      ? {headers: {Authorization: process.env.MCP_AUTHORIZATION}}
      : undefined
  }
}

export const mcp = new MCPClient({servers})
export const hasServers = Object.keys(servers).length > 0
