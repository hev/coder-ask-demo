---
id: "reference/api/enterprise#get-oauth2-application"
title: "Enterprise"
heading: "Get OAuth2 application"
group: "Reference"
order: 1242
url: "/docs/reference/api/enterprise#get-oauth2-application"
anchor: "get-oauth2-application"
terms: ["oauth2","application","fetches","single","provider","including","callback","endpoints","example","request","curl","http","coder","server","8080","apps","accept","json","session","token","string","authorization","device","revoke","icon","497f6eca","6276","4993","bfeb","53cbbbba6f08","name","section","tools","ietf","codersdk","oauth2providerapp","code","samples","apikey","parameters"]
hash: "a59bc695c2cd4e4788f036b45af5e2f077babc6720b39d11836ac196a7b1bfe4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/oauth2-provider/apps/{app} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-oauth2-application"},{"kind":"code","literal":"{\n  \"callback_url\": \"string\",\n  \"endpoints\": {\n    \"authorization\": \"string\",\n    \"device_authorization\": \"string\",\n    \"token\": \"string\",\n    \"token_revoke\": \"string\"\n  },\n  \"icon\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"name\": \"string\"\n}","chunkId":"reference/api/enterprise#get-oauth2-application"},{"kind":"code","literal":"GET /api/v2/oauth2-provider/apps/{app}","chunkId":"reference/api/enterprise#get-oauth2-application"},{"kind":"code","literal":"app","chunkId":"reference/api/enterprise#get-oauth2-application"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-oauth2-application"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-oauth2-application"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-oauth2-application"},{"kind":"value","literal":"codersdk.OAuth2ProviderApp","chunkId":"reference/api/enterprise#get-oauth2-application"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-oauth2-application"}]
sources: [{"chunkId":"reference/api/enterprise#get-oauth2-application","url":"/docs/reference/api/enterprise#get-oauth2-application","anchor":"get-oauth2-application"}]
---

Fetches a single OAuth2 provider application by ID, including its callback URL and OAuth2 endpoints.
