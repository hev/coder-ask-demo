---
id: "reference/api/git#get-user-external-auths"
title: "Git"
heading: "Get user external auths"
group: "Reference"
order: 1316
url: "/docs/reference/api/git#get-user-external-auths"
anchor: "get-user-external-auths"
terms: ["user","external","auths","returns","authenticated","auth","link","provider","including","expiry","refresh","token","presence","example","request","curl","http","coder","server","8080","accept","application","json","session","true","created","2019","24t14","expires","string","updated","validate","error","section","tools","ietf","codersdk","externalauthlink","code","samples"]
hash: "b89e30eb03fefcac9819f038aa611c50e4421a6659d754c664ab45a3b28c00ad"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/external-auth \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/git#get-user-external-auths"},{"kind":"code","literal":"{\n  \"authenticated\": true,\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"expires\": \"2019-08-24T14:15:22Z\",\n  \"has_refresh_token\": true,\n  \"provider_id\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\",\n  \"validate_error\": \"string\"\n}","chunkId":"reference/api/git#get-user-external-auths"},{"kind":"code","literal":"GET /api/v2/external-auth","chunkId":"reference/api/git#get-user-external-auths"},{"kind":"value","literal":"section-6","chunkId":"reference/api/git#get-user-external-auths"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/git#get-user-external-auths"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/git#get-user-external-auths"},{"kind":"value","literal":"codersdk.ExternalAuthLink","chunkId":"reference/api/git#get-user-external-auths"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/git#get-user-external-auths"}]
sources: [{"chunkId":"reference/api/git#get-user-external-auths","url":"/docs/reference/api/git#get-user-external-auths","anchor":"get-user-external-auths"}]
---

Returns the authenticated user's external auth link for a git provider, including expiry and refresh-token presence.
