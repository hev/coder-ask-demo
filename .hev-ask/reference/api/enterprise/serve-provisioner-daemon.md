---
id: "reference/api/enterprise#serve-provisioner-daemon"
title: "Enterprise"
heading: "Serve provisioner daemon"
group: "Reference"
order: 1277
url: "/docs/reference/api/enterprise#serve-provisioner-daemon"
anchor: "serve-provisioner-daemon"
terms: ["serve","provisioner","daemon","upgrades","connection","external","jobs","organization","example","request","curl","http","coder","server","8080","organizations","provisionerdaemons","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning","schema","switching","protocols"]
hash: "345ae91140f534685b7ac04f3b4e477a1a100bfe1b34a0d63c3dddcca70a8aec"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/provisionerdaemons/serve \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#serve-provisioner-daemon"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/provisionerdaemons/serve","chunkId":"reference/api/enterprise#serve-provisioner-daemon"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#serve-provisioner-daemon"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#serve-provisioner-daemon"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#serve-provisioner-daemon"},{"kind":"value","literal":"section-6.2.2","chunkId":"reference/api/enterprise#serve-provisioner-daemon"},{"kind":"value","literal":"6.2.2","chunkId":"reference/api/enterprise#serve-provisioner-daemon"}]
sources: [{"chunkId":"reference/api/enterprise#serve-provisioner-daemon","url":"/docs/reference/api/enterprise#serve-provisioner-daemon","anchor":"serve-provisioner-daemon"}]
---

Upgrades the connection so an external provisioner daemon can serve jobs for an organization.
