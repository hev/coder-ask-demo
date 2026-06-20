---
id: "tutorials/faqs#i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load"
title: "FAQs"
heading: "I installed Coder and created a workspace but the icons do not load"
group: "Tutorials"
order: 2629
url: "/docs/tutorials/faqs#i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load"
anchor: "i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load"
terms: ["installed","coder","created","workspace","icons","load","explains","missing","usually","mean","agent","cannot","reach","server","because","access","reachable","normally","creates","internet","accessible","reverse","proxy","self","contained","local","setups","must","workspaces","http","localhost","3000","address","important","concept","understand","able","coderaccessurl","build","thus"]
hash: "002c793867fe04c553c8972ffb2f9ad97b949e44f0a7bcd12374e457d7efd003"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server --access-url http://localhost:3000 --address 0.0.0.0:3000","chunkId":"tutorials/faqs#i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load"},{"kind":"code","literal":"coder server","chunkId":"tutorials/faqs#i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load"},{"kind":"code","literal":"CODER_ACCESS_URL","chunkId":"tutorials/faqs#i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load"},{"kind":"value","literal":"e.g","chunkId":"tutorials/faqs#i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load"}]
sources: [{"chunkId":"tutorials/faqs#i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load","url":"/docs/tutorials/faqs#i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load","anchor":"i-installed-coder-and-created-a-workspace-but-the-icons-do-not-load"}]
---

Explains that missing workspace icons usually mean the agent cannot reach the Coder server because the access URL isn't reachable from the workspace; Coder normally creates an internet-accessible reverse proxy, and for self-contained local setups the access URL must be set so workspaces can reach the server.
