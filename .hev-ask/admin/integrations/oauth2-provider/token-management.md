---
id: "admin/integrations/oauth2-provider#token-management"
title: "OAuth2 Provider"
heading: "Token Management"
group: "Administration"
order: 215
url: "/docs/admin/integrations/oauth2-provider#token-management"
anchor: "token-management"
terms: ["token","management","documents","managing","oauth2","tokens","including","refreshing","expired","access","either","http","basic","form","based","client","authentication","revoking","application","curl","post","secret","content","type","urlencoded","grant","refresh","coder","delete","authorization","bearer","session","option","clientsecretbasic","clientid","clientsecret","granttype","refreshtoken","coderurl","parameters"]
hash: "54b486ac7c7e079d880abebc70543c2aa808e5126353ec839abd65590b31036c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -X POST \\\n  -u \"$CLIENT_ID:$CLIENT_SECRET\" \\\n  -H \"Content-Type: application/x-www-form-urlencoded\" \\\n  -d \"grant_type=refresh_token\" \\\n  -d \"refresh_token=$REFRESH_TOKEN\" \\\n  \"$CODER_URL/oauth2/tokens\"","chunkId":"admin/integrations/oauth2-provider#token-management"},{"kind":"code","literal":"curl -X POST \\\n  -H \"Content-Type: application/x-www-form-urlencoded\" \\\n  -d \"grant_type=refresh_token\" \\\n  -d \"refresh_token=$REFRESH_TOKEN\" \\\n  -d \"client_id=$CLIENT_ID\" \\\n  -d \"client_secret=$CLIENT_SECRET\" \\\n  \"$CODER_URL/oauth2/tokens\"","chunkId":"admin/integrations/oauth2-provider#token-management"},{"kind":"code","literal":"curl -X DELETE \\\n  -H \"Authorization: Bearer $CODER_SESSION_TOKEN\" \\\n  \"$CODER_URL/oauth2/tokens?client_id=$CLIENT_ID\"","chunkId":"admin/integrations/oauth2-provider#token-management"},{"kind":"code","literal":"client_secret_basic","chunkId":"admin/integrations/oauth2-provider#token-management"},{"kind":"code","literal":"client_secret_post","chunkId":"admin/integrations/oauth2-provider#token-management"}]
sources: [{"chunkId":"admin/integrations/oauth2-provider#token-management","url":"/docs/admin/integrations/oauth2-provider#token-management","anchor":"token-management"}]
---

Documents managing OAuth2 tokens, including refreshing an expired access token using either HTTP Basic or form-based client authentication, and revoking all tokens for an application.
