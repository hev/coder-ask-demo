---
id: "reference/api/organizations#create-organization"
title: "Organizations"
heading: "Create organization"
group: "Reference"
order: 1353
url: "/docs/reference/api/organizations#create-organization"
anchor: "create-organization"
terms: ["create","organization","creates","returning","details","including","name","display","default","flag","example","request","curl","post","http","coder","server","8080","organizations","content","type","application","json","accept","session","token","description","string","icon","created","2019","24t14","497f6eca","6276","4993","bfeb","53cbbbba6f08","true","updated","body"]
hash: "9573c092ff9b311c761f0bd4edde55a558ee53d08dee759d8b0d3e29360c8c1c"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/organizations \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/organizations#create-organization"},{"kind":"code","literal":"{\n  \"description\": \"string\",\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"name\": \"string\"\n}","chunkId":"reference/api/organizations#create-organization"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"description\": \"string\",\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"is_default\": true,\n  \"name\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/organizations#create-organization"},{"kind":"code","literal":"POST /api/v2/organizations","chunkId":"reference/api/organizations#create-organization"},{"kind":"code","literal":"body","chunkId":"reference/api/organizations#create-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/organizations#create-organization"},{"kind":"value","literal":"codersdk.CreateOrganizationRequest","chunkId":"reference/api/organizations#create-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/organizations#create-organization"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/organizations#create-organization"},{"kind":"value","literal":"codersdk.Organization","chunkId":"reference/api/organizations#create-organization"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/organizations#create-organization"}]
sources: [{"chunkId":"reference/api/organizations#create-organization","url":"/docs/reference/api/organizations#create-organization","anchor":"create-organization"}]
---

Creates a new organization, returning its details including name, display name, and default flag.
