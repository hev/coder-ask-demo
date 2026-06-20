---
id: "reference/api/git#post-external-auth-device-by-id"
title: "Git"
heading: "Post external auth device by ID"
group: "Reference"
order: 1317
url: "/docs/reference/api/git#post-external-auth-device-by-id"
anchor: "post-external-auth-device-by-id"
terms: ["post","external","auth","device","completes","authorization","flow","provider","returning","content","success","example","request","curl","http","coder","server","8080","externalauth","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","perform"]
hash: "cfdb6d47caa930f08a145356a74f8d745d2997a2c7faa658ea4b69d1829be7b0"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/external-auth/{externalauth}/device \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/git#post-external-auth-device-by-id"},{"kind":"code","literal":"POST /api/v2/external-auth/{externalauth}/device","chunkId":"reference/api/git#post-external-auth-device-by-id"},{"kind":"code","literal":"externalauth","chunkId":"reference/api/git#post-external-auth-device-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/git#post-external-auth-device-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/git#post-external-auth-device-by-id"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/git#post-external-auth-device-by-id"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/git#post-external-auth-device-by-id"}]
sources: [{"chunkId":"reference/api/git#post-external-auth-device-by-id","url":"/docs/reference/api/git#post-external-auth-device-by-id","anchor":"post-external-auth-device-by-id"}]
---

Completes the device authorization flow for a git provider, returning no content on success.
