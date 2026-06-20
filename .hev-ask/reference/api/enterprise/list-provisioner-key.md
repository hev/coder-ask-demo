---
id: "reference/api/enterprise#list-provisioner-key"
title: "Enterprise"
heading: "List provisioner key"
group: "Reference"
order: 1262
url: "/docs/reference/api/enterprise#list-provisioner-key"
anchor: "list-provisioner-key"
terms: ["list","provisioner","lists","keys","belonging","organization","tags","metadata","example","request","curl","http","coder","server","8080","organizations","provisionerkeys","accept","application","json","session","token","created","2019","24t14","497f6eca","6276","4993","bfeb","53cbbbba6f08","name","string","452c1a86","a0af","475b","b03f","724878b0f387","property1","property2","array"]
hash: "e60a1627278422c2bc51ea5e5d1ee883d6d4513ecb18f370f20a3dc4eab90b6b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/provisionerkeys \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"[\n  {\n    \"created_at\": \"2019-08-24T14:15:22Z\",\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"name\": \"string\",\n    \"organization\": \"452c1a86-a0af-475b-b03f-724878b0f387\",\n    \"tags\": {\n      \"property1\": \"string\",\n      \"property2\": \"string\"\n    }\n  }\n]","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/provisionerkeys","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"» created_at","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"» id","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"» name","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"» organization","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"» tags","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"code","literal":"»» [any property]","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"value","literal":"codersdk.ProvisionerKey","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"value","literal":"codersdk.ProvisionerKeyTags","chunkId":"reference/api/enterprise#list-provisioner-key"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#list-provisioner-key"}]
sources: [{"chunkId":"reference/api/enterprise#list-provisioner-key","url":"/docs/reference/api/enterprise#list-provisioner-key","anchor":"list-provisioner-key"}]
---

Lists the provisioner keys belonging to an organization, each with its tags and metadata.
