---
id: "reference/api/enterprise#update-oauth2-application"
title: "Enterprise"
heading: "Update OAuth2 application"
group: "Reference"
order: 1285
url: "/docs/reference/api/enterprise#update-oauth2-application"
anchor: "update-oauth2-application"
terms: ["update","oauth2","application","updates","existing","provider","name","callback","icon","example","request","curl","http","coder","server","8080","apps","content","type","json","accept","session","token","string","endpoints","authorization","device","revoke","497f6eca","6276","4993","bfeb","53cbbbba6f08","body","section","codersdk","putoauth2providerapprequest","tools","ietf","oauth2providerapp"]
hash: "93593e3b3831d26d766cf6861677e74af485d57d9d5973b3f2e8e57ec018f448"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/oauth2-provider/apps/{app} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"code","literal":"{\n  \"callback_url\": \"string\",\n  \"icon\": \"string\",\n  \"name\": \"string\"\n}","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"code","literal":"{\n  \"callback_url\": \"string\",\n  \"endpoints\": {\n    \"authorization\": \"string\",\n    \"device_authorization\": \"string\",\n    \"token\": \"string\",\n    \"token_revoke\": \"string\"\n  },\n  \"icon\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"name\": \"string\"\n}","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"code","literal":"PUT /api/v2/oauth2-provider/apps/{app}","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"code","literal":"app","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"value","literal":"codersdk.PutOAuth2ProviderAppRequest","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"value","literal":"codersdk.OAuth2ProviderApp","chunkId":"reference/api/enterprise#update-oauth2-application"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-oauth2-application"}]
sources: [{"chunkId":"reference/api/enterprise#update-oauth2-application","url":"/docs/reference/api/enterprise#update-oauth2-application","anchor":"update-oauth2-application"}]
---

Updates an existing OAuth2 provider application's name, callback URL, or icon.
