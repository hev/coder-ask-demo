---
id: "reference/api/prebuilds#update-prebuilds-settings"
title: "Prebuilds"
heading: "Update prebuilds settings"
group: "Reference"
order: 1366
url: "/docs/reference/api/prebuilds#update-prebuilds-settings"
anchor: "update-prebuilds-settings"
terms: ["update","prebuilds","settings","updates","such","pausing","resuming","reconciliation","example","request","curl","http","coder","server","8080","content","type","application","json","accept","session","token","paused","true","body","section","codersdk","prebuildssettings","tools","ietf","code","samples","apikey","parameter","reconciliationpaused","parameters","name","required","description","responses"]
hash: "ffd82e374f00b54246cebc93441ac0721f85f397b89ce665e7f3efbd394d9c27"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/prebuilds/settings \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"code","literal":"{\n  \"reconciliation_paused\": true\n}","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"code","literal":"PUT /api/v2/prebuilds/settings","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"code","literal":"body","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"value","literal":"section-4","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"value","literal":"codersdk.PrebuildsSettings","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"value","literal":"section-4.1","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/prebuilds#update-prebuilds-settings"},{"kind":"value","literal":"4.1","chunkId":"reference/api/prebuilds#update-prebuilds-settings"}]
sources: [{"chunkId":"reference/api/prebuilds#update-prebuilds-settings","url":"/docs/reference/api/prebuilds#update-prebuilds-settings","anchor":"update-prebuilds-settings"}]
---

Updates the prebuilds settings, such as pausing or resuming reconciliation.
