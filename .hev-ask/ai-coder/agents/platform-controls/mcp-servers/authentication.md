---
id: "ai-coder/agents/platform-controls/mcp-servers#authentication"
title: "MCP Servers"
heading: "Authentication"
group: "Run AI Coding Agents in Coder"
order: 783
url: "/docs/ai-coder/agents/platform-controls/mcp-servers#authentication"
anchor: "authentication"
terms: ["authentication","describes","five","server","modes","none","oauth2","either","manual","configuration","auto","discovery","static","header","arbitrary","custom","headers","forwarding","user","oidc","identity","token","notes","secrets","never","returned","responses","mode","works","only","users","authenticated","coder","client","auth","secret","scopes","authorization","value","links"]
hash: "dc4d814de6ddee530cfc3d891d8821481bd079cf18c765a165741238fd67f5aa"
mode: "agent-primary"
facts: [{"kind":"code","literal":"oauth2_client_id","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"code","literal":"oauth2_auth_url","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"code","literal":"oauth2_token_url","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"code","literal":"oauth2_client_secret","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"code","literal":"oauth2_scopes","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"code","literal":"api_key_header","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"code","literal":"Authorization","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"code","literal":"api_key_value","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"code","literal":"user_links.oauth_access_token","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"code","literal":"Authorization: Bearer \u003ctoken\u003e","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/mcp-servers#authentication","url":"/docs/ai-coder/agents/platform-controls/mcp-servers#authentication","anchor":"authentication"}]
---

Describes the five MCP server authentication modes: none, OAuth2 with either manual configuration or auto-discovery, a static API key header, arbitrary custom headers, and forwarding the user's OIDC identity token. Notes that secrets are never returned in API responses and that the OIDC mode works only for users who authenticated to Coder via OIDC.
