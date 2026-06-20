---
id: "reference/api/enterprise#fetch-provisioner-key-details"
title: "Enterprise"
heading: "Fetch provisioner key details"
group: "Reference"
order: 1228
url: "/docs/reference/api/enterprise#fetch-provisioner-key-details"
anchor: "fetch-provisioner-key-details"
terms: ["fetch","provisioner","details","fetches","single","including","tags","owning","organization","example","request","curl","http","coder","server","8080","provisionerkeys","provisionerkey","accept","application","json","created","2019","24t14","497f6eca","6276","4993","bfeb","53cbbbba6f08","name","string","452c1a86","a0af","475b","b03f","724878b0f387","property1","property2","section","tools"]
hash: "17f88a1647a8a4e8eca0230de59d8d3fe4feb5e1e315c71f9f94cea84d0251f1"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/provisionerkeys/{provisionerkey} \\\n  -H 'Accept: application/json'","chunkId":"reference/api/enterprise#fetch-provisioner-key-details"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"name\": \"string\",\n  \"organization\": \"452c1a86-a0af-475b-b03f-724878b0f387\",\n  \"tags\": {\n    \"property1\": \"string\",\n    \"property2\": \"string\"\n  }\n}","chunkId":"reference/api/enterprise#fetch-provisioner-key-details"},{"kind":"code","literal":"GET /api/v2/provisionerkeys/{provisionerkey}","chunkId":"reference/api/enterprise#fetch-provisioner-key-details"},{"kind":"code","literal":"provisionerkey","chunkId":"reference/api/enterprise#fetch-provisioner-key-details"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#fetch-provisioner-key-details"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#fetch-provisioner-key-details"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#fetch-provisioner-key-details"},{"kind":"value","literal":"codersdk.ProvisionerKey","chunkId":"reference/api/enterprise#fetch-provisioner-key-details"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#fetch-provisioner-key-details"}]
sources: [{"chunkId":"reference/api/enterprise#fetch-provisioner-key-details","url":"/docs/reference/api/enterprise#fetch-provisioner-key-details","anchor":"fetch-provisioner-key-details"}]
---

Fetches details of a single provisioner key, including its tags and owning organization.
