---
id: "ai-coder/agents/extending-agents#workspace-mcp-tools"
title: "Extending Agents"
heading: "Workspace MCP tools"
group: "Run AI Coding Agents in Coder"
order: 730
url: "/docs/ai-coder/agents/extending-agents#workspace-mcp-tools"
anchor: "workspace-mcp-tools"
terms: ["workspace","tools","describes","templates","expose","custom","through","configuration","file","root","agent","discovers","connect","registers","alongside","built","covers","stdio","versus","http","transports","turn","discovery","short","timeout","skips","unresponsive","servers","server","name","tool","prefixing","avoid","collisions","separate","call","timeouts","mcpservers","github","command"]
hash: "6ece4c5acafbb8cb16656fcc150ba2d735f0b06830154c65a80d701c9e6c40b2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"mcpServers\": {\n    \"github\": {\n      \"command\": \"github-mcp-server\",\n      \"args\": [\"--token\", \"...\"]\n    },\n    \"my-api\": {\n      \"type\": \"http\",\n      \"url\": \"http://localhost:8080/mcp\",\n      \"headers\": { \"Authorization\": \"Bearer ...\" }\n    }\n  }\n}","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"code","literal":".mcp.json","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"code","literal":"mcpServers","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"code","literal":"command","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"code","literal":"url","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"code","literal":"type","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"code","literal":"args","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"code","literal":"env","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"code","literal":"headers","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"code","literal":"serverName__toolName","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"},{"kind":"value","literal":"modelcontextprotocol.io","chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools"}]
sources: [{"chunkId":"ai-coder/agents/extending-agents#workspace-mcp-tools","url":"/docs/ai-coder/agents/extending-agents#workspace-mcp-tools","anchor":"workspace-mcp-tools"}]
---

Describes how templates expose custom MCP tools through a configuration file at the workspace root, which the agent discovers on connect and registers alongside built-in tools. Covers stdio versus HTTP transports, per-turn discovery with a short timeout that skips unresponsive servers, server-name tool prefixing to avoid collisions, and separate discovery and tool-call timeouts.
