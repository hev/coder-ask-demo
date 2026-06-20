---
id: "reference/api/enterprise#create-oauth2-application-secret"
title: "Enterprise"
heading: "Create OAuth2 application secret"
group: "Reference"
order: 1216
url: "/docs/reference/api/enterprise#create-oauth2-application-secret"
anchor: "create-oauth2-application-secret"
terms: ["create","oauth2","application","secret","generates","client","existing","returning","full","value","once","example","request","curl","post","http","coder","server","8080","provider","apps","secrets","accept","json","session","token","string","497f6eca","6276","4993","bfeb","53cbbbba6f08","array","item","responseschema","section","tools","ietf","codersdk","oauth2providerappsecretfull"]
hash: "dff5beaf8eb3ccaef5e9a6a444aa4814bf3b41241a711b1f7cf720d3c35db9ad"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/oauth2-provider/apps/{app}/secrets \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"code","literal":"[\n  {\n    \"client_secret_full\": \"string\",\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\"\n  }\n]","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"code","literal":"POST /api/v2/oauth2-provider/apps/{app}/secrets","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"code","literal":"app","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"code","literal":"» client_secret_full","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"code","literal":"» id","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"flag","literal":"-responseschema","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"value","literal":"codersdk.OAuth2ProviderAppSecretFull","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"value","literal":"create-oauth2-application-secret.-responseschema","chunkId":"reference/api/enterprise#create-oauth2-application-secret"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#create-oauth2-application-secret"}]
sources: [{"chunkId":"reference/api/enterprise#create-oauth2-application-secret","url":"/docs/reference/api/enterprise#create-oauth2-application-secret","anchor":"create-oauth2-application-secret"}]
---

Generates a new client secret for an existing OAuth2 application, returning the full secret value once.
