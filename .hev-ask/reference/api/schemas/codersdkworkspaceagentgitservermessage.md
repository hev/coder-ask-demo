---
id: "reference/api/schemas#codersdkworkspaceagentgitservermessage"
title: "Schemas"
heading: "codersdk.WorkspaceAgentGitServerMessage"
group: "Reference"
order: 1807
url: "/docs/reference/api/schemas#codersdkworkspaceagentgitservermessage"
anchor: "codersdkworkspaceagentgitservermessage"
terms: ["codersdk","workspaceagentgitservermessage","message","object","representing","workspace","agent","server","coder","public","string","repositories","branch","remote","origin","removed","true","repo","root","unified","diff","scanned","2019","24t14","type","changes","workspaceagentrepochanges","workspaceagentgitservermessagetype","remoteorigin","reporoot","unifieddiff","scannedat","properties","name","required","restrictions","description","false","array"]
hash: "f46e5cc395ed9c82a296085396470c9141f78897aa49b6ea8db851c19daf9381"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"message\": \"string\",\n  \"repositories\": [\n    {\n      \"branch\": \"string\",\n      \"remote_origin\": \"string\",\n      \"removed\": true,\n      \"repo_root\": \"string\",\n      \"unified_diff\": \"string\"\n    }\n  ],\n  \"scanned_at\": \"2019-08-24T14:15:22Z\",\n  \"type\": \"changes\"\n}","chunkId":"reference/api/schemas#codersdkworkspaceagentgitservermessage"},{"kind":"code","literal":"message","chunkId":"reference/api/schemas#codersdkworkspaceagentgitservermessage"},{"kind":"code","literal":"repositories","chunkId":"reference/api/schemas#codersdkworkspaceagentgitservermessage"},{"kind":"code","literal":"scanned_at","chunkId":"reference/api/schemas#codersdkworkspaceagentgitservermessage"},{"kind":"code","literal":"type","chunkId":"reference/api/schemas#codersdkworkspaceagentgitservermessage"},{"kind":"value","literal":"codersdk.WorkspaceAgentGitServerMessage","chunkId":"reference/api/schemas#codersdkworkspaceagentgitservermessage"},{"kind":"value","literal":"codersdk.WorkspaceAgentRepoChanges","chunkId":"reference/api/schemas#codersdkworkspaceagentgitservermessage"},{"kind":"value","literal":"codersdk.WorkspaceAgentGitServerMessageType","chunkId":"reference/api/schemas#codersdkworkspaceagentgitservermessage"}]
sources: [{"chunkId":"reference/api/schemas#codersdkworkspaceagentgitservermessage","url":"/docs/reference/api/schemas#codersdkworkspaceagentgitservermessage","anchor":"codersdkworkspaceagentgitservermessage"}]
---

Message object representing a workspace agent git server message in the Coder SDK / public API.
