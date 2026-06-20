---
id: "ai-coder/agents/platform-controls/git-providers#gitlab-configuration"
title: "Git Providers"
heading: "GitLab configuration"
group: "Run AI Coding Agents in Coder"
order: 778
url: "/docs/ai-coder/agents/platform-controls/git-providers#gitlab-configuration"
anchor: "gitlab-configuration"
terms: ["gitlab","configuration","describes","cloud","service","needs","extra","base","self","hosted","instances","derive","automatically","auth","notes","default","scopes","suffice","basic","merge","request","features","require","additional","read","write","repository","shows","external","settings","coder","primary","type","client","xxxxxx","secret","xxxxxxx","user","token","https"]
hash: "df99817e0663c99f4d38bc1019dd5a2e044aa9673cfd904f77b477d308deef43"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_EXTERNAL_AUTH_0_ID=\"primary-gitlab\"\nCODER_EXTERNAL_AUTH_0_TYPE=gitlab\nCODER_EXTERNAL_AUTH_0_CLIENT_ID=xxxxxx\nCODER_EXTERNAL_AUTH_0_CLIENT_SECRET=xxxxxxx\nCODER_EXTERNAL_AUTH_0_SCOPES=\"write_repository read_api\"","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"},{"kind":"code","literal":"gitlab.com","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"},{"kind":"code","literal":"API_BASE_URL","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"},{"kind":"code","literal":"AUTH_URL","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"},{"kind":"code","literal":"read_user","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"},{"kind":"code","literal":"read_api","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"},{"kind":"code","literal":"write_repository","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"},{"kind":"code","literal":"TOKEN_URL","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"},{"kind":"code","literal":"https://gitlab.example.com/api/v4","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/git-providers#gitlab-configuration","url":"/docs/ai-coder/agents/platform-controls/git-providers#gitlab-configuration","anchor":"gitlab-configuration"}]
---

Describes GitLab configuration, where the cloud service needs no extra base URL and self-hosted instances derive it automatically from the auth URL. Notes that default scopes suffice for basic auth but merge-request features require additional read-API and write-repository scopes, and shows the self-hosted external auth settings.
