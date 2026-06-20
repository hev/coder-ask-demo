---
id: "ai-coder/ai-gateway/auth#create-a-coder-api-token"
title: "Authentication"
heading: "Create a Coder API token"
group: "Run AI Coding Agents in Coder"
order: 836
url: "/docs/ai-coder/ai-gateway/auth#create-a-coder-api-token"
anchor: "create-a-coder-api-token"
terms: ["create","coder","token","explains","generating","dashboard","account","settings","including","printing","current","session","creating","named","long","lived","lifetime","recommends","short","lifetimes","automation","limit","exposure","leaks","login","tokens","generate","refer","sessions","headless","service","authentication","print","name","blast","radius"]
hash: "1af43e2cca3480b5c2da4179a774f7115b13fb5318d901e57d8b58049bdc695d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder login token","chunkId":"ai-coder/ai-gateway/auth#create-a-coder-api-token"},{"kind":"code","literal":"coder tokens create --lifetime 30d -n my-ai-token","chunkId":"ai-coder/ai-gateway/auth#create-a-coder-api-token"}]
sources: [{"chunkId":"ai-coder/ai-gateway/auth#create-a-coder-api-token","url":"/docs/ai-coder/ai-gateway/auth#create-a-coder-api-token","anchor":"create-a-coder-api-token"}]
---

Explains generating a Coder API token from the dashboard account settings or via the CLI, including printing the current session token or creating a named long-lived token with a lifetime. It recommends short lifetimes for automation and CI to limit exposure if a token leaks.
