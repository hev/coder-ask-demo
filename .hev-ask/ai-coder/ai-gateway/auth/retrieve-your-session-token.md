---
id: "ai-coder/ai-gateway/auth#retrieve-your-session-token"
title: "Authentication"
heading: "Retrieve your session token"
group: "Run AI Coding Agents in Coder"
order: 837
url: "/docs/ai-coder/ai-gateway/auth#retrieve-your-session-token"
anchor: "retrieve-your-session-token"
terms: ["retrieve","session","token","notes","logged","coder","user","their","current","alternatively","generate","long","lived","dashboard","points","headless","authentication","service","accounts","export","anthropic","login","base","https","example","aibridge","account","refer"]
hash: "0f28c239470d5cb078c60f637feeafe264db544dbda0fe2f41cfa8c23a6f6fed"
mode: "agent-primary"
facts: [{"kind":"code","literal":"export ANTHROPIC_API_KEY=$(coder login token)\nexport ANTHROPIC_BASE_URL=\"https://coder.example.com/api/v2/aibridge/anthropic\"","chunkId":"ai-coder/ai-gateway/auth#retrieve-your-session-token"},{"kind":"code","literal":"coder login token","chunkId":"ai-coder/ai-gateway/auth#retrieve-your-session-token"}]
sources: [{"chunkId":"ai-coder/ai-gateway/auth#retrieve-your-session-token","url":"/docs/ai-coder/ai-gateway/auth#retrieve-your-session-token","anchor":"retrieve-your-session-token"}]
---

Notes that a logged-in Coder CLI user can retrieve their current session token, or alternatively generate a long-lived API token from the dashboard, and points to headless authentication for service accounts.
