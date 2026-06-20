---
id: "admin/users/sessions-tokens#short-lived-tokens-sessions"
title: "Sessions \u0026 API Tokens"
heading: "Short-Lived Tokens (Sessions)"
group: "Administration"
order: 659
url: "/docs/admin/users/sessions-tokens#short-lived-tokens-sessions"
anchor: "short-lived-tokens-sessions"
terms: ["short","lived","tokens","sessions","describes","session","backstage","plugin","generate","retrieve","current","token","scripts","settings","control","default","duration","automatic","refresh","coder","login","export","https","example","auth","disable","expiry","github","authenticate","behalf","account","visit","following","already","logged","automation","useful","passing","other","tools"]
hash: "2fea489b4e577e5608edff40800440a16368e776e601a45391e93c16e9bfac2e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder login token","chunkId":"admin/users/sessions-tokens#short-lived-tokens-sessions"},{"kind":"code","literal":"export CODER_SESSION_TOKEN=$(coder login token)","chunkId":"admin/users/sessions-tokens#short-lived-tokens-sessions"},{"kind":"code","literal":"https://coder.example.com/cli-auth","chunkId":"admin/users/sessions-tokens#short-lived-tokens-sessions"},{"kind":"code","literal":"CODER_SESSION_DURATION","chunkId":"admin/users/sessions-tokens#short-lived-tokens-sessions"},{"kind":"code","literal":"CODER_DISABLE_SESSION_EXPIRY_REFRESH","chunkId":"admin/users/sessions-tokens#short-lived-tokens-sessions"},{"kind":"flag","literal":"--session-duration","chunkId":"admin/users/sessions-tokens#short-lived-tokens-sessions"},{"kind":"flag","literal":"--disable-session-expiry-refresh","chunkId":"admin/users/sessions-tokens#short-lived-tokens-sessions"},{"kind":"value","literal":"github.com","chunkId":"admin/users/sessions-tokens#short-lived-tokens-sessions"}]
sources: [{"chunkId":"admin/users/sessions-tokens#short-lived-tokens-sessions","url":"/docs/admin/users/sessions-tokens#short-lived-tokens-sessions","anchor":"short-lived-tokens-sessions"}]
---

Describes short-lived session tokens used by the CLI and Backstage plugin, how to generate or retrieve the current session token for scripts, and the settings that control default session duration and automatic refresh.
