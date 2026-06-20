---
id: "reference/api/enterprise#invalidate-presets-for-template"
title: "Enterprise"
heading: "Invalidate presets for template"
group: "Reference"
order: 1261
url: "/docs/reference/api/enterprise#invalidate-presets-for-template"
anchor: "invalidate-presets-for-template"
terms: ["invalidate","presets","template","invalidates","prebuild","caches","returning","were","invalidated","example","request","curl","post","http","coder","server","8080","templates","prebuilds","accept","application","json","session","token","preset","name","string","version","section","tools","ietf","codersdk","invalidatepresetsresponse","code","samples","apikey","parameters","type","required","description"]
hash: "868d47e94f7594481d9180f91cfe0a9c63ba527d41b683b7087980c1cf49d17e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/templates/{template}/prebuilds/invalidate \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#invalidate-presets-for-template"},{"kind":"code","literal":"{\n  \"invalidated\": [\n    {\n      \"preset_name\": \"string\",\n      \"template_name\": \"string\",\n      \"template_version_name\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/enterprise#invalidate-presets-for-template"},{"kind":"code","literal":"POST /api/v2/templates/{template}/prebuilds/invalidate","chunkId":"reference/api/enterprise#invalidate-presets-for-template"},{"kind":"code","literal":"template","chunkId":"reference/api/enterprise#invalidate-presets-for-template"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#invalidate-presets-for-template"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#invalidate-presets-for-template"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#invalidate-presets-for-template"},{"kind":"value","literal":"codersdk.InvalidatePresetsResponse","chunkId":"reference/api/enterprise#invalidate-presets-for-template"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#invalidate-presets-for-template"}]
sources: [{"chunkId":"reference/api/enterprise#invalidate-presets-for-template","url":"/docs/reference/api/enterprise#invalidate-presets-for-template","anchor":"invalidate-presets-for-template"}]
---

Invalidates the prebuild caches for a template's presets, returning which presets were invalidated.
