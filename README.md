# mastra-mcp-agent

[Mastra](https://mastra.ai/) で作った AI エージェントに、MCP サーバーのツールを使わせるサンプルです。

```
あなたの質問
   ↓
Mastra の Agent（OpenAI・Anthropic・Google など、好きな LLM）
   ↓  使いたいツールを選ぶ
MCPClient（@mastra/mcp）
   ↓
MCP サーバー（backlog-mcp-server など）
```

例えば「PROJ-123 の課題を要約して」と聞くと、エージェントが backlog-mcp-server の課題取得ツールを呼んで、その結果をもとに答えます。

## すぐに試す

必要なもの: Node.js 24 以上、pnpm、使う LLM の API キー

```sh
pnpm install
cp .env.example .env
```

`.env` を開いて、最低限これを埋めます。

```sh
# 使うモデル（書かなければ anthropic/claude-opus-5-5）
MODEL=openai/gpt-5
# そのモデルのプロバイダーの API キー
OPENAI_API_KEY=sk-...

# つなぐ MCP サーバー（この例では Backlog）
BACKLOG_DOMAIN=example.backlog.jp
BACKLOG_API_KEY=...
```

質問を渡して実行します。

```sh
pnpm start "PROJ-123 の課題の内容を要約して"
```

## 設定

### モデル

`MODEL` に `プロバイダー/モデル名` で書きます。API キーは、使うプロバイダーのものだけあれば動きます。

| プロバイダー | `MODEL` の例 | API キーの環境変数 |
| --- | --- | --- |
| OpenAI | `openai/gpt-5` | `OPENAI_API_KEY` |
| Anthropic | `anthropic/claude-opus-5-5` | `ANTHROPIC_API_KEY` |
| Google | `google/gemini-2.5-pro` | `GOOGLE_GENERATIVE_AI_API_KEY` |

ほかのプロバイダーやモデルも、Mastra のモデルルーターが知っているものなら使えます。

### MCP サーバー

`.env` に設定を書いたサーバーにだけつなぎます。両方書けば、両方のツールを使えます。

| 名前 | つなぎ方 | 設定する環境変数 |
| --- | --- | --- |
| `backlog` | `npx -y backlog-mcp-server` を手元で起動して、標準入出力でつなぐ | `BACKLOG_DOMAIN`、`BACKLOG_API_KEY` |
| `remote` | URL でつなぐ（Streamable HTTP） | `MCP_URL`、認証が要るなら `MCP_AUTHORIZATION`（例: `Bearer xxx`） |

エージェントから見たツール名は `サーバー名_ツール名`（例: `backlog_get_issue`）になります。

別の MCP サーバーを足したいときは、`src/mcp.ts` の `servers` に 1 つ足します。

```ts
servers.github = {
  command: "npx",
  args: ["-y", "@modelcontextprotocol/server-github"],
  env: {GITHUB_PERSONAL_ACCESS_TOKEN: process.env.GITHUB_TOKEN!}
}
```

## ファイル

| ファイル | 役割 |
| --- | --- |
| `src/index.ts` | 入口。MCP からツールを取ってエージェントに渡し、答えを表示する |
| `src/mcp.ts` | MCP クライアントと、つなぐサーバーの設定 |
| `src/agent.ts` | エージェント（モデルと指示文） |
| `.env.example` | 環境変数の見本 |

## 開発

```sh
pnpm typecheck
```
