---
id: "ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers"
title: "MCP Servers"
heading: "Coder identity headers"
group: "Run AI Coding Agents in Coder"
order: 784
url: "/docs/ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers"
anchor: "coder-identity-headers"
terms: ["coder","identity","headers","explains","servers","configured","receive","owner","chat","subchat","workspace","identifiers","request","alongside","auth","header","letting","first","party","server","correlate","tool","call","originating","because","these","leak","option","default","meant","only","trusted","wins","colliding","forward","true","type","forwardcoderheaders","following","every"]
hash: "50a4e15705f447e78e7bdb848058c5ad24df4fb00c63cc18a47824f479291802"
mode: "agent-primary"
facts: [{"kind":"code","literal":"forward_coder_headers = true","chunkId":"ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers"},{"kind":"code","literal":"auth_type","chunkId":"ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers"},{"kind":"code","literal":"X-Coder-Owner-Id","chunkId":"ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers"},{"kind":"code","literal":"X-Coder-Chat-Id","chunkId":"ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers"},{"kind":"code","literal":"X-Coder-Subchat-Id","chunkId":"ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers"},{"kind":"code","literal":"X-Coder-Workspace-Id","chunkId":"ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers","url":"/docs/ai-coder/agents/platform-controls/mcp-servers#coder-identity-headers","anchor":"coder-identity-headers"}]
---

Explains that MCP servers configured to receive Coder identity headers get owner, chat, subchat, and workspace identifiers on each request alongside the auth header, letting a first-party server correlate a tool call to the originating chat. Because these headers leak chat identity the option is off by default and meant only for trusted servers, and a configured auth header wins over a colliding identity header.
