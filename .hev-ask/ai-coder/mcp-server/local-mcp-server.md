---
id: "ai-coder/mcp-server#local-mcp-server"
title: "MCP Server"
heading: "Local MCP server"
group: "Run AI Coding Agents in Coder"
order: 947
url: "/docs/ai-coder/mcp-server#local-mcp-server"
anchor: "local-mcp-server"
terms: ["local","server","explains","coder","automatically","configure","clients","like","claude","desktop","cursor","after","logging","directly","other","agents","warns","acts","same","identity","perform","action","user","behalf","fine","grained","permissions","still","development","first","login","https","example","client","interact","options","servers","machine","following","command"]
hash: "cdd6e720e51f71df4fb5fd3befa9bffd30cb0fcaa2eceea7df0ae67ccbad50be"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# First log in to Coder. \ncoder login \u003chttps://coder.example.com\u003e\n\n# Configure your client with the Coder MCP\ncoder exp mcp configure claude-desktop # Configure Claude Desktop to interact with Coder\ncoder exp mcp configure cursor # Configure Cursor to interact with Coder","chunkId":"ai-coder/mcp-server#local-mcp-server"},{"kind":"code","literal":"coder exp mcp server","chunkId":"ai-coder/mcp-server#local-mcp-server"},{"kind":"value","literal":"coder.com","chunkId":"ai-coder/mcp-server#local-mcp-server"}]
sources: [{"chunkId":"ai-coder/mcp-server#local-mcp-server","url":"/docs/ai-coder/mcp-server#local-mcp-server","anchor":"local-mcp-server"}]
---

Explains that the Coder CLI can automatically configure the MCP server for clients like Claude Desktop and Cursor after logging in, or run the MCP server directly for other agents. It warns that the MCP server acts with the same identity as the CLI and can perform any action on the user's behalf, with fine-grained permissions still in development.
