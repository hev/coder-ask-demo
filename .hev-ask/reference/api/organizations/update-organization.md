---
id: "reference/api/organizations#update-organization"
title: "Organizations"
heading: "Update organization"
group: "Reference"
order: 1359
url: "/docs/reference/api/organizations#update-organization"
anchor: "update-organization"
terms: ["update","organization","updates","name","display","description","icon","example","request","curl","patch","http","coder","server","8080","organizations","content","type","application","json","accept","session","token","string","created","2019","24t14","497f6eca","6276","4993","bfeb","53cbbbba6f08","default","true","updated","body","section","codersdk","updateorganizationrequest","tools"]
hash: "ff8c432419d00e61337b167656bcec896c01002ccdbf67c46bfd2175d5534f8e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/organizations/{organization} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/organizations#update-organization"},{"kind":"code","literal":"{\n  \"description\": \"string\",\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"name\": \"string\"\n}","chunkId":"reference/api/organizations#update-organization"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"description\": \"string\",\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"is_default\": true,\n  \"name\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/organizations#update-organization"},{"kind":"code","literal":"PATCH /api/v2/organizations/{organization}","chunkId":"reference/api/organizations#update-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/organizations#update-organization"},{"kind":"code","literal":"body","chunkId":"reference/api/organizations#update-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/organizations#update-organization"},{"kind":"value","literal":"codersdk.UpdateOrganizationRequest","chunkId":"reference/api/organizations#update-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/organizations#update-organization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/organizations#update-organization"},{"kind":"value","literal":"codersdk.Organization","chunkId":"reference/api/organizations#update-organization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/organizations#update-organization"}]
sources: [{"chunkId":"reference/api/organizations#update-organization","url":"/docs/reference/api/organizations#update-organization","anchor":"update-organization"}]
---

Updates an organization's name, display name, description, or icon.
