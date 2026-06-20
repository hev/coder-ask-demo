---
id: "reference/api/enterprise#get-oauth2-application-secrets"
title: "Enterprise"
heading: "Get OAuth2 application secrets"
group: "Reference"
order: 1243
url: "/docs/reference/api/enterprise#get-oauth2-application-secrets"
anchor: "get-oauth2-application-secrets"
terms: ["oauth2","application","secrets","lists","returning","truncated","secret","values","last","timestamps","example","request","curl","http","coder","server","8080","provider","apps","accept","json","session","token","client","string","497f6eca","6276","4993","bfeb","53cbbbba6f08","array","item","responseschema","section","tools","ietf","codersdk","oauth2providerappsecret","code","samples"]
hash: "77ad982581a85ac2020562693c4e75a939c67537a0d69a303ab6e0f742c69c16"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/oauth2-provider/apps/{app}/secrets \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"code","literal":"[\n  {\n    \"client_secret_truncated\": \"string\",\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"last_used_at\": \"string\"\n  }\n]","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"code","literal":"GET /api/v2/oauth2-provider/apps/{app}/secrets","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"code","literal":"app","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"code","literal":"» client_secret_truncated","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"code","literal":"» id","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"code","literal":"» last_used_at","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"flag","literal":"-responseschema","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"value","literal":"codersdk.OAuth2ProviderAppSecret","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"value","literal":"get-oauth2-application-secrets.-responseschema","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-oauth2-application-secrets"}]
sources: [{"chunkId":"reference/api/enterprise#get-oauth2-application-secrets","url":"/docs/reference/api/enterprise#get-oauth2-application-secrets","anchor":"get-oauth2-application-secrets"}]
---

Lists the secrets for an OAuth2 application, returning truncated secret values and last-used timestamps.
