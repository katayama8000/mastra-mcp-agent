# mastra-mcp-agent

Mastra で作った AI エージェントから、MCP クライアントを通して MCP サーバーのツールを使うサンプル。

```
ユーザーの質問 → Mastra の Agent（Claude）→ MCPClient → MCP サーバー（backlog-mcp-server など）
```

## つながる MCP サーバー

`.env` に書いたものだけにつなぐ（`src/mcp.ts`）。

| 名前 | つなぎ方 | 必要な環境変数 |
| --- | --- | --- |
| `backlog` | `npx -y backlog-mcp-server` を子プロセスで起動（stdio） | `BACKLOG_DOMAIN`、`BACKLOG_API_KEY` |
| `remote` | URL でつなぐ（Streamable HTTP） | `MCP_URL`（認証が要るなら `MCP_AUTHORIZATION`） |

ツール名は `サーバー名_ツール名`（例: `backlog_get_issue`）になる。サーバーを足すときは `src/mcp.ts` の `servers` に足す。

## 動かし方

```sh
pnpm install
cp .env.example .env   # ANTHROPIC_API_KEY と、つなぎたいサーバーの設定を書く
pnpm start "PROJ-123 の課題の内容を要約して"
```

- モデルは `anthropic/claude-opus-5-5`（`src/agent.ts`）。`ANTHROPIC_API_KEY` を使う。
- 型チェック: `pnpm typecheck`

## ファイル

- `src/mcp.ts`: MCP クライアント（`@mastra/mcp` の `MCPClient`）とつなぐサーバーの設定
- `src/agent.ts`: エージェント（`@mastra/core` の `Agent`）
- `src/index.ts`: CLI。MCP のツールを取ってエージェントに渡し、答えを表示する
