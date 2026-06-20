---
id: "reference/api/users#expire-api-key"
title: "Users"
heading: "Expire API key"
group: "Reference"
order: 1969
url: "/docs/reference/api/users#expire-api-key"
anchor: "expire-api-key"
terms: ["expire","forces","immediately","example","request","curl","http","coder","server","8080","users","user","keys","keyid","accept","session","token","section","tools","ietf","codersdk","response","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","content","found","internal"]
hash: "bf34dc5f732bea87037792510b844c4a00d362b1706a81811f1663580fcb29bb"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/users/{user}/keys/{keyid}/expire \\\n  -H 'Accept: */*' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#expire-api-key"},{"kind":"code","literal":"PUT /api/v2/users/{user}/keys/{keyid}/expire","chunkId":"reference/api/users#expire-api-key"},{"kind":"code","literal":"user","chunkId":"reference/api/users#expire-api-key"},{"kind":"code","literal":"keyid","chunkId":"reference/api/users#expire-api-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#expire-api-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#expire-api-key"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/users#expire-api-key"},{"kind":"value","literal":"section-6.5.4","chunkId":"reference/api/users#expire-api-key"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/users#expire-api-key"},{"kind":"value","literal":"section-6.6.1","chunkId":"reference/api/users#expire-api-key"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/users#expire-api-key"},{"kind":"value","literal":"6.5.4","chunkId":"reference/api/users#expire-api-key"},{"kind":"value","literal":"6.6.1","chunkId":"reference/api/users#expire-api-key"}]
sources: [{"chunkId":"reference/api/users#expire-api-key","url":"/docs/reference/api/users#expire-api-key","anchor":"expire-api-key"}]
---

Forces an API key to expire immediately.
