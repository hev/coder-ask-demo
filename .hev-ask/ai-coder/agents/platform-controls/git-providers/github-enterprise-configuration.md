---
id: "ai-coder/agents/platform-controls/git-providers#github-enterprise-configuration"
title: "Git Providers"
heading: "GitHub Enterprise configuration"
group: "Run AI Coding Agents in Coder"
order: 777
url: "/docs/ai-coder/agents/platform-controls/git-providers#github-enterprise-configuration"
anchor: "github-enterprise-configuration"
terms: ["github","enterprise","configuration","explains","public","needs","extra","self","hosted","must","base","external","auth","config","diff","viewer","without","coder","defaults","clone","push","still","work","silently","fails","only","setting","both","configs","exist","https","token","additional","needed","apibaseurl","existing","coderexternalauth0id","primary","coderexternalauth0type","coderexternalauth0clientid"]
hash: "a6b8d409bf61b8bd7a8802a2b954bc56558e323b068dbb77e700dc506ab4026f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"github.com","chunkId":"ai-coder/agents/platform-controls/git-providers#github-enterprise-configuration"},{"kind":"code","literal":"API_BASE_URL","chunkId":"ai-coder/agents/platform-controls/git-providers#github-enterprise-configuration"},{"kind":"code","literal":"https://api.github.com","chunkId":"ai-coder/agents/platform-controls/git-providers#github-enterprise-configuration"},{"kind":"code","literal":"AUTH_URL","chunkId":"ai-coder/agents/platform-controls/git-providers#github-enterprise-configuration"},{"kind":"code","literal":"TOKEN_URL","chunkId":"ai-coder/agents/platform-controls/git-providers#github-enterprise-configuration"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/git-providers#github-enterprise-configuration","url":"/docs/ai-coder/agents/platform-controls/git-providers#github-enterprise-configuration","anchor":"github-enterprise-configuration"}]
---

Explains that public GitHub needs no extra configuration but self-hosted GitHub Enterprise must add an API base URL to its external auth config for the diff viewer. Without it Coder defaults to the public GitHub API so clone and push still work but the diff viewer silently fails, and only the GHE config needs the setting when both GitHub and GHE configs exist.
