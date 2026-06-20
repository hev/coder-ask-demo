---
id: "reference/api/organizations#get-organization-by-id"
title: "Organizations"
heading: "Get organization by ID"
group: "Reference"
order: 1355
url: "/docs/reference/api/organizations#get-organization-by-id"
anchor: "get-organization-by-id"
terms: ["organization","fetches","single","returning","metadata","default","status","example","request","curl","http","coder","server","8080","organizations","accept","application","json","session","token","created","2019","24t14","description","string","display","name","icon","497f6eca","6276","4993","bfeb","53cbbbba6f08","true","updated","section","tools","ietf","codersdk","code"]
hash: "b655da4a8ce0dd7994d8dfe7cdd945c8cdddf08da9196b7a76b9c7d809471167"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/organizations#get-organization-by-id"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"description\": \"string\",\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"is_default\": true,\n  \"name\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/organizations#get-organization-by-id"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}","chunkId":"reference/api/organizations#get-organization-by-id"},{"kind":"code","literal":"organization","chunkId":"reference/api/organizations#get-organization-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/organizations#get-organization-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/organizations#get-organization-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/organizations#get-organization-by-id"},{"kind":"value","literal":"codersdk.Organization","chunkId":"reference/api/organizations#get-organization-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/organizations#get-organization-by-id"}]
sources: [{"chunkId":"reference/api/organizations#get-organization-by-id","url":"/docs/reference/api/organizations#get-organization-by-id","anchor":"get-organization-by-id"}]
---

Fetches a single organization by ID, returning its metadata and default status.
