---
id: "reference/api/users#get-user-tokens"
title: "Users"
heading: "Get user tokens"
group: "Reference"
order: 1984
url: "/docs/reference/api/users#get-user-tokens"
anchor: "get-user-tokens"
terms: ["user","tokens","lists","belonging","example","request","curl","http","coder","server","8080","users","keys","accept","application","json","session","token","include","expired","array","item","allow","list","type","created","expires","last","lifetime","seconds","login","scope","scopes","name","updated","model","price","provider","seat","aibridge"]
hash: "ff88c417d761fc51a8e33ec0f3a9e555139c38bf1cae162bf13d7546b699b767"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/keys/tokens \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"GET /api/v2/users/{user}/keys/tokens","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"include_expired","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» allow_list","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"»» id","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"»» type","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» created_at","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» expires_at","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» id","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» last_used","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» lifetime_seconds","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» login_type","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» scope","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» scopes","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» token_name","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» updated_at","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"» user_id","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"type","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"ai_model_price","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"ai_provider","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"ai_seat","chunkId":"reference/api/users#get-user-tokens"},{"kind":"code","literal":"aibridge_interception","chunkId":"reference/api/users#get-user-tokens"}]
sources: [{"chunkId":"reference/api/users#get-user-tokens","url":"/docs/reference/api/users#get-user-tokens","anchor":"get-user-tokens"}]
---

Lists the API tokens belonging to a user.
