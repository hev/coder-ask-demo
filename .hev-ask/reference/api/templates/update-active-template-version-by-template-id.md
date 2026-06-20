---
id: "reference/api/templates#update-active-template-version-by-template-id"
title: "Templates"
heading: "Update active template version by template ID"
group: "Reference"
order: 1957
url: "/docs/reference/api/templates#update-active-template-version-by-template-id"
anchor: "update-active-template-version-by-template-id"
terms: ["update","active","template","version","sets","workspaces","build","example","request","curl","patch","http","coder","server","8080","templates","versions","content","type","application","json","accept","session","token","497f6eca","6276","4993","bfeb","53cbbbba6f08","detail","string","message","validations","field","body","section","codersdk","updateactivetemplateversion","tools","ietf"]
hash: "d00ef5899b5fc08421d0b7cac20ae271b43ce8a4ba7794a46704cd1235e13791"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/templates/{template}/versions \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"code","literal":"{\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\"\n}","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"code","literal":"PATCH /api/v2/templates/{template}/versions","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"code","literal":"template","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"code","literal":"body","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"value","literal":"codersdk.UpdateActiveTemplateVersion","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/templates#update-active-template-version-by-template-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#update-active-template-version-by-template-id"}]
sources: [{"chunkId":"reference/api/templates#update-active-template-version-by-template-id","url":"/docs/reference/api/templates#update-active-template-version-by-template-id","anchor":"update-active-template-version-by-template-id"}]
---

Sets which template version is the active one new workspaces build from.
