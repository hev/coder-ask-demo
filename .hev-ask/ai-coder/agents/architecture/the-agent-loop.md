---
id: "ai-coder/agents/architecture#the-agent-loop"
title: "Architecture"
heading: "The agent loop"
group: "Run AI Coding Agents in Coder"
order: 715
url: "/docs/ai-coder/agents/architecture#the-agent-loop"
anchor: "the-agent-loop"
terms: ["agent","loop","walks","through","control","plane","background","prompt","saved","chat","marked","pending","running","conversation","streamed","provider","tool","calls","executed","against","workspace","needed","cycle","repeats","until","final","response","leaves","waiting","also","covers","automatic","context","compaction","token","usage","crosses","threshold","message","queuing"]
hash: "706f20e5bc056f75d0036421efaa5d568215303e949849a3786cac2625b61f17"
mode: "agent-primary"
facts: [{"kind":"code","literal":"pending","chunkId":"ai-coder/agents/architecture#the-agent-loop"},{"kind":"code","literal":"running","chunkId":"ai-coder/agents/architecture#the-agent-loop"},{"kind":"code","literal":"waiting","chunkId":"ai-coder/agents/architecture#the-agent-loop"}]
sources: [{"chunkId":"ai-coder/agents/architecture#the-agent-loop","url":"/docs/ai-coder/agents/architecture#the-agent-loop","anchor":"the-agent-loop"}]
---

Walks through the agent loop as a control-plane background job: the prompt is saved and the chat marked pending, then running, the conversation is streamed to the provider, tool calls are executed against the workspace as needed, and the cycle repeats until a final response leaves the chat waiting. Also covers automatic context compaction when token usage crosses a threshold and message queuing during active turns.
