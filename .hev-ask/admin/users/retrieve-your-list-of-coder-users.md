---
id: "admin/users#retrieve-your-list-of-coder-users"
title: "Users"
heading: "Retrieve your list of Coder users"
group: "Administration"
order: 585
url: "/docs/admin/users#retrieve-your-list-of-coder-users"
anchor: "retrieve-your-list-of-coder-users"
terms: ["retrieve","list","coder","users","shows","export","user","endpoint","including","processing","json","response","curl","http","server","8080","accept","application","session","token","keys","unique","cols","jqlang","file","visit","documentation","more","options","apikey","results","process"]
hash: "787b358eaf7eba16afe0b1ef747e122299314fd03376c9550f56c94c2bc607b3"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder users list \u003e users.csv","chunkId":"admin/users#retrieve-your-list-of-coder-users"},{"kind":"code","literal":"curl -X GET http://coder-server:8080/api/v2/users \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"admin/users#retrieve-your-list-of-coder-users"},{"kind":"code","literal":"curl -X GET http://coder-server:8080/api/v2/users \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY' | \\\n  jq -r '.users | (map(keys) | add | unique) as $cols | $cols, (.[] | [.[$cols[]]] | @csv)' \u003e users.csv","chunkId":"admin/users#retrieve-your-list-of-coder-users"},{"kind":"code","literal":"users list","chunkId":"admin/users#retrieve-your-list-of-coder-users"},{"kind":"code","literal":"jq","chunkId":"admin/users#retrieve-your-list-of-coder-users"},{"kind":"value","literal":"jqlang.org","chunkId":"admin/users#retrieve-your-list-of-coder-users"}]
sources: [{"chunkId":"admin/users#retrieve-your-list-of-coder-users","url":"/docs/admin/users#retrieve-your-list-of-coder-users","anchor":"retrieve-your-list-of-coder-users"}]
---

Shows how to export the user list to CSV using the Coder CLI or the get-users API endpoint, including processing the JSON response into CSV.
