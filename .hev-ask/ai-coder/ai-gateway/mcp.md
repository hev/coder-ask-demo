---
id: "ai-coder/ai-gateway/mcp"
title: "MCP Tools Injection"
heading: null
group: "Run AI Coding Agents in Coder"
order: 892
url: "/docs/ai-coder/ai-gateway/mcp"
anchor: null
terms: ["explains","gateway","connect","servers","automatically","inject","their","tools","requests","letting","administrators","centrally","manage","users","while","warning","injected","feature","deprecated","maintained","only","critical","security","patches","covers","supported","transport","oauth2","requirements","configuring","connections","through","external","auth","applications","user","token","filtering","allow","deny"]
hash: "de8d891c98717372a11c0ad6760e2d228e725a3003c1aeb6d279d32d9fdddfd4"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_EXTERNAL_AUTH_0_TYPE=github\nCODER_EXTERNAL_AUTH_0_CLIENT_ID=...\nCODER_EXTERNAL_AUTH_0_CLIENT_SECRET=...\n# Tell AI Gateway where it can find this service's remote MCP server.\nCODER_EXTERNAL_AUTH_0_MCP_URL=https://api.githubcopilot.com/mcp/","chunkId":"ai-coder/ai-gateway/mcp"},{"kind":"code","literal":"CODER_EXTERNAL_AUTH_0_MCP_TOOL_ALLOW_REGEX=(.+_gist.*)\nCODER_EXTERNAL_AUTH_0_MCP_TOOL_DENY_REGEX=(create_gist)","chunkId":"ai-coder/ai-gateway/mcp"},{"kind":"code","literal":"\u003e 1. bmcp_github_update_gist\n\u003e 2. bmcp_github_list_gists\n\u003e","chunkId":"ai-coder/ai-gateway/mcp"},{"kind":"code","literal":"_gist","chunkId":"ai-coder/ai-gateway/mcp"},{"kind":"code","literal":"create_gist","chunkId":"ai-coder/ai-gateway/mcp"},{"kind":"code","literal":"bmcp_","chunkId":"ai-coder/ai-gateway/mcp"},{"kind":"code","literal":"github","chunkId":"ai-coder/ai-gateway/mcp"},{"kind":"value","literal":"v2.32","chunkId":"ai-coder/ai-gateway/mcp"},{"kind":"value","literal":"modelcontextprotocol.io","chunkId":"ai-coder/ai-gateway/mcp"},{"kind":"value","literal":"github.com","chunkId":"ai-coder/ai-gateway/mcp"}]
sources: [{"chunkId":"ai-coder/ai-gateway/mcp","url":"/docs/ai-coder/ai-gateway/mcp","anchor":null}]
---

Explains how AI Gateway can connect to MCP servers and automatically inject their tools into requests, letting administrators centrally manage which tools users get, while warning that this injected-MCP feature is deprecated and maintained only for critical security patches. It covers the supported transport and OAuth2 requirements, configuring connections through External Auth applications using each user's token, filtering injected tools with allow/deny patterns, and how injected tools are prefixed and namespaced.
