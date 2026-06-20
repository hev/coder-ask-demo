---
id: "reference/api/templates#update-template-settings-by-id"
title: "Templates"
heading: "Update template settings by ID"
group: "Reference"
order: 1958
url: "/docs/reference/api/templates#update-template-settings-by-id"
anchor: "update-template-settings-by-id"
terms: ["update","template","settings","updates","such","scheduling","access","lifecycle","options","example","request","curl","patch","http","coder","server","8080","templates","content","type","application","json","accept","session","token","body","section","codersdk","updatetemplatemeta","tools","ietf","code","samples","apikey","parameter","activitybumpms","allowuserautostart","true","allowuserautostop","allowusercancelworkspacejobs"]
hash: "4438b148d4ca5cd77a3e0364d6bedae226b2a971099fd5ee06e96c5db791fc11"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/templates/{template} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#update-template-settings-by-id"},{"kind":"code","literal":"PATCH /api/v2/templates/{template}","chunkId":"reference/api/templates#update-template-settings-by-id"},{"kind":"code","literal":"template","chunkId":"reference/api/templates#update-template-settings-by-id"},{"kind":"code","literal":"body","chunkId":"reference/api/templates#update-template-settings-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#update-template-settings-by-id"},{"kind":"value","literal":"codersdk.UpdateTemplateMeta","chunkId":"reference/api/templates#update-template-settings-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#update-template-settings-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#update-template-settings-by-id"},{"kind":"value","literal":"codersdk.Template","chunkId":"reference/api/templates#update-template-settings-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#update-template-settings-by-id"}]
sources: [{"chunkId":"reference/api/templates#update-template-settings-by-id","url":"/docs/reference/api/templates#update-template-settings-by-id","anchor":"update-template-settings-by-id"}]
---

Updates a template's settings, such as scheduling, access, and lifecycle options, by its ID.
