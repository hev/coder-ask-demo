---
id: "ai-coder/custom-agents#example"
title: "Custom Agents"
heading: "Example"
group: "Run AI Coding Agents in Coder"
order: 932
url: "/docs/ai-coder/custom-agents#example"
anchor: "example"
terms: ["example","gives","wiring","custom","agent","coder","tasks","inside","workspace","logging","having","configure","server","activity","reported","back","control","plane","points","real","world","module","while","noting","template","must","also","made","compatible","login","export","status","slug","logic","syntax","here","name","command","option","create"]
hash: "c62926e5c868d7ec30829302b6d9ff040f2f5a8b09a1b02f410a05c7d7c34cc7"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder login\nexport CODER_MCP_APP_STATUS_SLUG=my-agent\n\n# Use your own agent's logic and syntax here:\nany-custom-agent configure-mcp --name \"coder\" --command \"coder exp mcp server\"","chunkId":"ai-coder/custom-agents#example"},{"kind":"value","literal":"option-2-create-or-duplicate-your-own-template","chunkId":"ai-coder/custom-agents#example"},{"kind":"value","literal":"github.com","chunkId":"ai-coder/custom-agents#example"},{"kind":"value","literal":"v1.3.0","chunkId":"ai-coder/custom-agents#example"},{"kind":"value","literal":"main.tf","chunkId":"ai-coder/custom-agents#example"}]
sources: [{"chunkId":"ai-coder/custom-agents#example","url":"/docs/ai-coder/custom-agents#example","anchor":"example"}]
---

Gives an example of wiring a custom agent into Coder Tasks from inside a workspace by logging in and having the agent configure and run the Coder MCP server so activity is reported back to the control plane, and points to a real-world module example while noting the template must also be made Tasks-compatible.
