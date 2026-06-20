---
id: "reference/cli/tokens#description"
title: "tokens"
heading: "Description"
group: "Reference"
order: 2482
url: "/docs/reference/cli/tokens#description"
anchor: "description"
terms: ["description","explains","tokens","authenticate","automated","clients","gives","examples","creating","token","listing","scoped","removing","coder","create","automation","list","scope","workspace","read","allow","uuid","remove","wuows4zsmx"]
hash: "527b91986da91fc110a9241c0cb4ffabb3bf5b63fefdd6d9f1f3a91e719b09f9"
mode: "source-primary"
facts: [{"kind":"code","literal":"Tokens are used to authenticate automated clients to Coder.\n  - Create a token for automation:\n\n     $ coder tokens create\n\n  - List your tokens:\n\n     $ coder tokens ls\n\n  - Create a scoped token:\n\n     $ coder tokens create --scope workspace:read --allow workspace:\u003cuuid\u003e\n\n  - Remove a token by ID:\n\n     $ coder tokens rm WuoWs4ZsMX","chunkId":"reference/cli/tokens#description"}]
sources: [{"chunkId":"reference/cli/tokens#description","url":"/docs/reference/cli/tokens#description","anchor":"description"}]
---

Explains that tokens authenticate automated clients and gives examples of creating a token, listing tokens, creating a scoped token, and removing a token by ID.
