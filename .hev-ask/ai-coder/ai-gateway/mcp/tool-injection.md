---
id: "ai-coder/ai-gateway/mcp#tool-injection"
title: "MCP Tools Injection"
heading: "Tool Injection"
group: "Run AI Coding Agents in Coder"
order: 893
url: "/docs/ai-coder/ai-gateway/mcp#tool-injection"
anchor: "tool-injection"
terms: ["tool","injection","describes","gateway","invokes","injected","tools","inner","loop","hidden","client","passing","results","back","upstream","until","model","needs","while","defined","relayed","execute","also","covers","injecting","coder","enabled","troubleshooting","many","errors","inactive","internal","servers","missing","external","auth","authentication","bmcp","bash","inject"]
hash: "7834b0b0f11f7311362236d74cc266345060cbb77e4e1c7f4efab804cd2c1815"
mode: "agent-primary"
facts: [{"kind":"code","literal":"bmcp_","chunkId":"ai-coder/ai-gateway/mcp#tool-injection"},{"kind":"code","literal":"Bash","chunkId":"ai-coder/ai-gateway/mcp#tool-injection"},{"kind":"code","literal":"CODER_AI_GATEWAY_INJECT_CODER_MCP_TOOLS=true","chunkId":"ai-coder/ai-gateway/mcp#tool-injection"},{"kind":"code","literal":"Invalid 'tools': array too long. Expected an array with maximum length 128, but got an array with length 132 instead","chunkId":"ai-coder/ai-gateway/mcp#tool-injection"},{"kind":"code","literal":"CODER_AI_GATEWAY_INJECT_CODER_MCP_TOOLS","chunkId":"ai-coder/ai-gateway/mcp#tool-injection"},{"kind":"code","literal":"true","chunkId":"ai-coder/ai-gateway/mcp#tool-injection"},{"kind":"value","literal":"i.e","chunkId":"ai-coder/ai-gateway/mcp#tool-injection"},{"kind":"value","literal":"docs.claude.com","chunkId":"ai-coder/ai-gateway/mcp#tool-injection"}]
sources: [{"chunkId":"ai-coder/ai-gateway/mcp#tool-injection","url":"/docs/ai-coder/ai-gateway/mcp#tool-injection","anchor":"tool-injection"}]
---

Describes how AI Gateway invokes injected MCP tools in an inner loop hidden from the client, passing results back upstream until the model has what it needs, while client-defined tools are relayed to the client to execute. It also covers injecting Coder's own MCP tools when enabled and troubleshooting too-many-tools errors, inactive internal MCP servers, and missing External Auth authentication.
