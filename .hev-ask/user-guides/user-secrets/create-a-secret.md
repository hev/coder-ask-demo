---
id: "user-guides/user-secrets#create-a-secret"
title: "User secrets"
heading: "Create a secret"
group: "User Guides"
order: 2762
url: "/docs/user-guides/user-secrets#create-a-secret"
anchor: "create-a-secret"
terms: ["create","secret","explains","creating","user","secrets","dashboard","injecting","environment","variables","files","both","recommends","supplying","sensitive","values","through","stdin","rather","flag","keep","shell","history","notes","platform","specific","file","path","behavior","trailing","newline","handling","echo","coder","description","workspace","tools","tool","config","configuration"]
hash: "321927d351b052a0aa763a5531a647154d34220172d8aab5111b90ecdbdbb07d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"echo -n \"$API_KEY\" | coder secret create api-key \\\n  --description \"API key for workspace tools\" \\\n  --env API_KEY","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"coder secret create tool-config \\\n  --description \"Tool configuration\" \\\n  --file ~/.config/tool/config.json \\\n  \u003c ./tool-config.json","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"echo -n \"$TOKEN\" | coder secret create service-token \\\n  --description \"Service token for workspace tools\" \\\n  --env SERVICE_TOKEN \\\n  --file ~/.config/service/token","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"coder secret create api-key \\\n  --value \"$API_KEY\" \\\n  --description \"API key for workspace tools\" \\\n  --env API_KEY","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"echo -n \"$API_KEY\" | coder secret create api-key --env API_KEY","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"coder secret create \u003cname\u003e","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"--env","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"coder_env","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"--file","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"~/","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"~/...","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"--value","chunkId":"user-guides/user-secrets#create-a-secret"},{"kind":"code","literal":"echo -n","chunkId":"user-guides/user-secrets#create-a-secret"}]
sources: [{"chunkId":"user-guides/user-secrets#create-a-secret","url":"/docs/user-guides/user-secrets#create-a-secret","anchor":"create-a-secret"}]
---

Explains creating user secrets in the dashboard or CLI and injecting them as environment variables, as files, or both. Recommends supplying sensitive values through stdin rather than a flag to keep them out of shell history, and notes platform-specific file path behavior and trailing-newline handling.
