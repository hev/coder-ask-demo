---
id: "reference/api/schemas#codersdkupdateworkspaceautostartrequest"
title: "Schemas"
heading: "codersdk.UpdateWorkspaceAutostartRequest"
group: "Reference"
order: 1762
url: "/docs/reference/api/schemas#codersdkupdateworkspaceautostartrequest"
anchor: "codersdkupdateworkspaceautostartrequest"
terms: ["codersdk","updateworkspaceautostartrequest","request","body","update","workspace","autostart","operation","coder","public","schedule","string","cron","iana","timezone","hour","central","properties","name","type","required","restrictions","description","false","expected","form","crontz","example","represents","0930","weekdays","defaults","present"]
hash: "bc237c501432ee20c8346b868d47e2af4fbc5e1873fad3a4468688c830194f22"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"schedule\": \"string\"\n}","chunkId":"reference/api/schemas#codersdkupdateworkspaceautostartrequest"},{"kind":"code","literal":"schedule","chunkId":"reference/api/schemas#codersdkupdateworkspaceautostartrequest"},{"kind":"code","literal":"CRON_TZ=\u003cIANA Timezone\u003e \u003cmin\u003e \u003chour\u003e * * \u003cdow\u003e","chunkId":"reference/api/schemas#codersdkupdateworkspaceautostartrequest"},{"kind":"code","literal":"CRON_TZ=US/Central 30 9 * * 1-5","chunkId":"reference/api/schemas#codersdkupdateworkspaceautostartrequest"},{"kind":"code","literal":"CRON_TZ","chunkId":"reference/api/schemas#codersdkupdateworkspaceautostartrequest"},{"kind":"value","literal":"codersdk.UpdateWorkspaceAutostartRequest","chunkId":"reference/api/schemas#codersdkupdateworkspaceautostartrequest"}]
sources: [{"chunkId":"reference/api/schemas#codersdkupdateworkspaceautostartrequest","url":"/docs/reference/api/schemas#codersdkupdateworkspaceautostartrequest","anchor":"codersdkupdateworkspaceautostartrequest"}]
---

Request body for the update workspace autostart operation in the Coder SDK / public API.
