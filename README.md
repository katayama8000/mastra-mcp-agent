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

## リモートの MCP サーバーを AI に追加するページ（`add-to-ai/index.html`）

リモートの MCP サーバーを、Claude・Codex・Gemini・ChatGPT に追加するためのページのサンプルです。ブラウザで開くだけで使えます（ビルド不要）。

```sh
open add-to-ai/index.html
```

名前と URL を入れると、AI ごとの追加方法が出ます。`index.html?name=Backlog&url=https://example.backlog.com/mcp` のように URL に付けると、最初から入った状態で開けます。

| AI | 追加のしかた | 根拠 |
| --- | --- | --- |
| Claude | **ワンクリック**。名前と URL が入った「カスタムコネクタを追加」画面が開き、ユーザーが「追加」を押す | [Anthropic のドキュメント](https://claude.com/docs/connectors/building/directory-vs-custom)の install link |
| Codex | コマンドをコピーして実行（`codex mcp add <名前> --url <URL>`） | Codex CLI の `codex mcp add` |
| Gemini CLI | コマンドをコピーして実行（`gemini mcp add --transport http -s user <名前> <URL>`） | [Gemini CLI のドキュメント](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md) |
| ChatGPT | URL をコピーして、設定画面から手で追加 | 追加画面を開く公式のリンクがない |
| Gemini（Web アプリ） | URL をコピーして、設定画面から手で追加 | 追加画面を開く公式のリンクがない |

Claude のリンクの形はこうです（`connectorUrl` はパーセントエンコードする）。

```
https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Backlog&connectorUrl=https%3A%2F%2Fexample.backlog.com%2Fmcp
```

組織全体に追加するときは、パスを `admin-settings/connectors` にします（Team / Enterprise の Owner 向け）。

## ファイル

| ファイル | 役割 |
| --- | --- |
| `src/index.ts` | 入口。MCP からツールを取ってエージェントに渡し、答えを表示する |
| `src/mcp.ts` | MCP クライアントと、つなぐサーバーの設定 |
| `src/agent.ts` | エージェント（モデルと指示文） |
| `.env.example` | 環境変数の見本 |
| `add-to-ai/index.html` | リモートの MCP サーバーを AI に追加するページ |

## 開発

```sh
pnpm typecheck
```
