---
id: "ai-coder/mcp-server#remote-mcp-server"
title: "MCP Server"
heading: "Remote MCP server"
group: "Run AI Coding Agents in Coder"
order: 948
url: "/docs/ai-coder/mcp-server#remote-mcp-server"
anchor: "remote-mcp-server"
terms: ["remote","server","describes","exposing","coder","http","based","agents","experimental","feature","enabled","experiment","flags","publishes","endpoint","notes","chatgpt","currently","compatible","applications","authenticate","oauth2","user","behalf","fine","grained","permissions","development","experiments","https","example","claude","expose","useful","connecting","like","subject","change","enable","activate"]
hash: "07a9cbdf09c1a0c9a5ec3296d09308306ad8c5854e6b11ef5630aa56ba6b6374"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_EXPERIMENTS=\"oauth2,mcp-server-http\" coder server\n# or\ncoder server --experiments=oauth2,mcp-server-http","chunkId":"ai-coder/mcp-server#remote-mcp-server"},{"kind":"code","literal":"https://coder.example.com/api/experimental/mcp/http","chunkId":"ai-coder/mcp-server#remote-mcp-server"},{"kind":"code","literal":"oauth2","chunkId":"ai-coder/mcp-server#remote-mcp-server"},{"kind":"code","literal":"mcp-server-http","chunkId":"ai-coder/mcp-server#remote-mcp-server"},{"kind":"value","literal":"claude.ai","chunkId":"ai-coder/mcp-server#remote-mcp-server"}]
sources: [{"chunkId":"ai-coder/mcp-server#remote-mcp-server","url":"/docs/ai-coder/mcp-server#remote-mcp-server","anchor":"remote-mcp-server"}]
---

Describes exposing the Coder MCP server over HTTP for web-based agents, an experimental feature enabled via experiment flags that publishes the server at an experimental endpoint. It notes web-based ChatGPT is not currently compatible, that applications authenticate via OAuth2 and can then act on the user's behalf, and that fine-grained permissions are in development.
