---
id: "reference/api/schemas#agentsdkexternalauthresponse"
title: "Schemas"
heading: "agentsdk.ExternalAuthResponse"
group: "Reference"
order: 1373
url: "/docs/reference/api/schemas#agentsdkexternalauthresponse"
anchor: "agentsdkexternalauthresponse"
terms: ["agentsdk","externalauthresponse","response","payload","returned","external","auth","endpoint","agent","workspace","control","plane","protocol","access","token","string","password","extra","type","username","workspaceagents","gitauth","accesstoken","tokenextra","properties","name","required","restrictions","description","false","object","deprecated","only","supported","backwards","compatibility"]
hash: "c3260ec5ec22c110e4036dcd6a41aa7c6a0c08a33d8300599d593adddc235760"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"access_token\": \"string\",\n  \"password\": \"string\",\n  \"token_extra\": {},\n  \"type\": \"string\",\n  \"url\": \"string\",\n  \"username\": \"string\"\n}","chunkId":"reference/api/schemas#agentsdkexternalauthresponse"},{"kind":"code","literal":"access_token","chunkId":"reference/api/schemas#agentsdkexternalauthresponse"},{"kind":"code","literal":"password","chunkId":"reference/api/schemas#agentsdkexternalauthresponse"},{"kind":"code","literal":"token_extra","chunkId":"reference/api/schemas#agentsdkexternalauthresponse"},{"kind":"code","literal":"type","chunkId":"reference/api/schemas#agentsdkexternalauthresponse"},{"kind":"code","literal":"url","chunkId":"reference/api/schemas#agentsdkexternalauthresponse"},{"kind":"code","literal":"username","chunkId":"reference/api/schemas#agentsdkexternalauthresponse"},{"kind":"code","literal":"/workspaceagents/me/gitauth","chunkId":"reference/api/schemas#agentsdkexternalauthresponse"},{"kind":"value","literal":"agentsdk.ExternalAuthResponse","chunkId":"reference/api/schemas#agentsdkexternalauthresponse"}]
sources: [{"chunkId":"reference/api/schemas#agentsdkexternalauthresponse","url":"/docs/reference/api/schemas#agentsdkexternalauthresponse","anchor":"agentsdkexternalauthresponse"}]
---

Response payload returned by the external auth endpoint in the agent SDK (workspace agent to control-plane protocol).
