---
id: "admin/integrations/oauth2-provider#creating-oauth2-applications"
title: "OAuth2 Provider"
heading: "Creating OAuth2 Applications"
group: "Administration"
order: 204
url: "/docs/admin/integrations/oauth2-provider#creating-oauth2-applications"
anchor: "creating-oauth2-applications"
terms: ["creating","oauth2","applications","describes","ways","create","application","coder","through","deployment","settings","management","generating","client","secret","curl","post","authorization","bearer","session","token","content","type","json","name","callback","https","myapp","example","icon","provider","apps","secrets","yourapp","method","navigate","click","fill","details","native"]
hash: "906c952a1ec9e2b4b4307634e9a134d4007ce7d57303afce0b49e165bc4119eb"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -X POST \\\n  -H \"Authorization: Bearer $CODER_SESSION_TOKEN\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"name\": \"My Application\",\n    \"callback_url\": \"https://myapp.example.com/callback\",\n    \"icon\": \"https://myapp.example.com/icon.png\"\n  }' \\\n  \"$CODER_URL/api/v2/oauth2-provider/apps\"","chunkId":"admin/integrations/oauth2-provider#creating-oauth2-applications"},{"kind":"code","literal":"curl -X POST \\\n  -H \"Authorization: Bearer $CODER_SESSION_TOKEN\" \\\n  \"$CODER_URL/api/v2/oauth2-provider/apps/$APP_ID/secrets\"","chunkId":"admin/integrations/oauth2-provider#creating-oauth2-applications"},{"kind":"code","literal":"https://yourapp.example.com/callback","chunkId":"admin/integrations/oauth2-provider#creating-oauth2-applications"},{"kind":"code","literal":"myapp://callback","chunkId":"admin/integrations/oauth2-provider#creating-oauth2-applications"}]
sources: [{"chunkId":"admin/integrations/oauth2-provider#creating-oauth2-applications","url":"/docs/admin/integrations/oauth2-provider#creating-oauth2-applications","anchor":"creating-oauth2-applications"}]
---

Describes two ways to create an OAuth2 application in Coder: through the deployment settings web UI, or through the management API by creating the app and generating a client secret.
