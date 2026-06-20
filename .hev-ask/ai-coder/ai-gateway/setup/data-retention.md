---
id: "ai-coder/ai-gateway/setup#data-retention"
title: "Setup"
heading: "Data Retention"
group: "Run AI Coding Agents in Coder"
order: 916
url: "/docs/ai-coder/ai-gateway/setup#data-retention"
anchor: "data-retention"
terms: ["data","retention","explains","gateway","records","prompts","token","usage","tool","calls","reasoning","default","period","configurable","flag","environment","variable","yaml","value","zero","retaining","indefinitely","points","documentation","formats","best","practices","coder","server","invocations","model","auditing","monitoring","purposes","retained","days","configure","coderaigatewayretention","aigateway","retain"]
hash: "654d4d5881dedb2ea9ed363a45a2fd760e4b8b96d65171d16db93c1beafd1bce"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server --ai-gateway-retention=90d","chunkId":"ai-coder/ai-gateway/setup#data-retention"},{"kind":"code","literal":"ai_gateway:\n  retention: 90d","chunkId":"ai-coder/ai-gateway/setup#data-retention"},{"kind":"code","literal":"--ai-gateway-retention","chunkId":"ai-coder/ai-gateway/setup#data-retention"},{"kind":"code","literal":"CODER_AI_GATEWAY_RETENTION","chunkId":"ai-coder/ai-gateway/setup#data-retention"}]
sources: [{"chunkId":"ai-coder/ai-gateway/setup#data-retention","url":"/docs/ai-coder/ai-gateway/setup#data-retention","anchor":"data-retention"}]
---

Explains that AI Gateway records prompts, token usage, tool calls, and reasoning for a default retention period that is configurable via a flag, environment variable, or YAML, with a value of zero retaining data indefinitely, and points to the data-retention documentation for formats and best practices.
