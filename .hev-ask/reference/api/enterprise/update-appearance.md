---
id: "reference/api/enterprise#update-appearance"
title: "Enterprise"
heading: "Update appearance"
group: "Reference"
order: 1278
url: "/docs/reference/api/enterprise#update-appearance"
anchor: "update-appearance"
terms: ["update","appearance","updates","deployment","settings","such","application","name","logo","banners","example","request","curl","http","coder","server","8080","content","type","json","accept","session","token","announcement","background","color","string","enabled","true","message","service","banner","body","section","codersdk","updateappearanceconfig","tools","ietf","code","samples"]
hash: "103afdf69e29f928eeb996df72fe98ec9304e944a6ad98a781de8219ed3b6093"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/appearance \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-appearance"},{"kind":"code","literal":"{\n  \"announcement_banners\": [\n    {\n      \"background_color\": \"string\",\n      \"enabled\": true,\n      \"message\": \"string\"\n    }\n  ],\n  \"application_name\": \"string\",\n  \"logo_url\": \"string\",\n  \"service_banner\": {\n    \"background_color\": \"string\",\n    \"enabled\": true,\n    \"message\": \"string\"\n  }\n}","chunkId":"reference/api/enterprise#update-appearance"},{"kind":"code","literal":"PUT /api/v2/appearance","chunkId":"reference/api/enterprise#update-appearance"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-appearance"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-appearance"},{"kind":"value","literal":"codersdk.UpdateAppearanceConfig","chunkId":"reference/api/enterprise#update-appearance"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-appearance"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-appearance"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-appearance"}]
sources: [{"chunkId":"reference/api/enterprise#update-appearance","url":"/docs/reference/api/enterprise#update-appearance","anchor":"update-appearance"}]
---

Updates the deployment appearance settings such as application name, logo, and banners.
