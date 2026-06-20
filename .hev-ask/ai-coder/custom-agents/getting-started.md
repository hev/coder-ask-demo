---
id: "ai-coder/custom-agents#getting-started"
title: "Custom Agents"
heading: "Getting Started"
group: "Run AI Coding Agents in Coder"
order: 933
url: "/docs/ai-coder/custom-agents#getting-started"
anchor: "getting-started"
terms: ["getting","started","explains","coder","uses","agents","report","activity","back","control","plane","display","dashboard","requiring","template","define","agent","gives","users","runs","server","relevant","command","needs","status","slug","token","environment","variables","latter","already","present","inside","workspace","modelcontextprotocol","registry","terraform","protocol","there","displayed"]
hash: "1d8f2c5dc39cfd2ee7739222ce9076db6cd181cdb0e32d00506b3a4f574775d2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder exp mcp server","chunkId":"ai-coder/custom-agents#getting-started"},{"kind":"code","literal":"CODER_MCP_APP_STATUS_SLUG","chunkId":"ai-coder/custom-agents#getting-started"},{"kind":"code","literal":"CODER_AGENT_TOKEN","chunkId":"ai-coder/custom-agents#getting-started"},{"kind":"value","literal":"modelcontextprotocol.io","chunkId":"ai-coder/custom-agents#getting-started"},{"kind":"value","literal":"registry.terraform.io","chunkId":"ai-coder/custom-agents#getting-started"}]
sources: [{"chunkId":"ai-coder/custom-agents#getting-started","url":"/docs/ai-coder/custom-agents#getting-started","anchor":"getting-started"}]
---

Explains that Coder uses MCP for agents to report activity back to the control plane for display in the dashboard, requiring the template to define an app for the agent that gives users a UI. The agent runs the Coder MCP server with the relevant command and needs the status-slug and agent-token environment variables, the latter already present inside a workspace.
