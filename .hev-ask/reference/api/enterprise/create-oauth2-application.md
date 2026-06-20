---
id: "reference/api/enterprise#create-oauth2-application"
title: "Enterprise"
heading: "Create OAuth2 application"
group: "Reference"
order: 1215
url: "/docs/reference/api/enterprise#create-oauth2-application"
anchor: "create-oauth2-application"
terms: ["create","oauth2","application","registers","provider","coder","returning","created","endpoints","example","request","curl","post","http","server","8080","apps","content","type","json","accept","session","token","callback","string","icon","name","authorization","device","revoke","497f6eca","6276","4993","bfeb","53cbbbba6f08","body","section","codersdk","postoauth2providerapprequest","tools"]
hash: "3003e2dee4dcaf234ece84b076eb23170721d9290e67a969d6333da1d63ac7b7"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/oauth2-provider/apps \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"code","literal":"{\n  \"callback_url\": \"string\",\n  \"icon\": \"string\",\n  \"name\": \"string\"\n}","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"code","literal":"{\n  \"callback_url\": \"string\",\n  \"endpoints\": {\n    \"authorization\": \"string\",\n    \"device_authorization\": \"string\",\n    \"token\": \"string\",\n    \"token_revoke\": \"string\"\n  },\n  \"icon\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"name\": \"string\"\n}","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"code","literal":"POST /api/v2/oauth2-provider/apps","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"value","literal":"codersdk.PostOAuth2ProviderAppRequest","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"value","literal":"codersdk.OAuth2ProviderApp","chunkId":"reference/api/enterprise#create-oauth2-application"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#create-oauth2-application"}]
sources: [{"chunkId":"reference/api/enterprise#create-oauth2-application","url":"/docs/reference/api/enterprise#create-oauth2-application","anchor":"create-oauth2-application"}]
---

Registers a new OAuth2 provider application with Coder, returning the created app and its OAuth2 endpoints.
