---
id: "reference/api/enterprise#get-appearance"
title: "Enterprise"
heading: "Get appearance"
group: "Reference"
order: 1230
url: "/docs/reference/api/enterprise#get-appearance"
anchor: "get-appearance"
terms: ["appearance","returns","deployment","settings","such","application","name","logo","announcement","service","banners","support","links","example","request","curl","http","coder","server","8080","accept","json","session","token","section","tools","ietf","codersdk","appearanceconfig","code","samples","apikey","responses","response","announcementbanners","backgroundcolor","string","enabled","true","message"]
hash: "dddabb59f51f201dda51449cacc5f3fbceaab63815e5242f40299074875731ab"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/appearance \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-appearance"},{"kind":"code","literal":"GET /api/v2/appearance","chunkId":"reference/api/enterprise#get-appearance"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-appearance"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-appearance"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-appearance"},{"kind":"value","literal":"codersdk.AppearanceConfig","chunkId":"reference/api/enterprise#get-appearance"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-appearance"}]
sources: [{"chunkId":"reference/api/enterprise#get-appearance","url":"/docs/reference/api/enterprise#get-appearance","anchor":"get-appearance"}]
---

Returns the deployment's appearance settings such as application name, logo, announcement and service banners, and support links.
