---
id: "reference/api/general#build-info"
title: "General"
heading: "Build info"
group: "Reference"
order: 1303
url: "/docs/reference/api/general#build-info"
anchor: "build-info"
terms: ["build","info","returns","deployment","information","such","version","dashboard","external","urls","provisioner","agent","versions","telemetry","status","example","request","curl","http","coder","server","8080","buildinfo","accept","application","json","string","true","upgrade","message","webpush","public","workspace","proxy","section","tools","ietf","codersdk","buildinforesponse","code"]
hash: "dd2e2d99a6ba714cbf18fedfbe2cbd18266a386acc5932ed91d0e55e561a9040"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/buildinfo \\\n  -H 'Accept: application/json'","chunkId":"reference/api/general#build-info"},{"kind":"code","literal":"{\n  \"agent_api_version\": \"string\",\n  \"dashboard_url\": \"string\",\n  \"deployment_id\": \"string\",\n  \"external_url\": \"string\",\n  \"provisioner_api_version\": \"string\",\n  \"telemetry\": true,\n  \"upgrade_message\": \"string\",\n  \"version\": \"string\",\n  \"webpush_public_key\": \"string\",\n  \"workspace_proxy\": true\n}","chunkId":"reference/api/general#build-info"},{"kind":"code","literal":"GET /api/v2/buildinfo","chunkId":"reference/api/general#build-info"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#build-info"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#build-info"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#build-info"},{"kind":"value","literal":"codersdk.BuildInfoResponse","chunkId":"reference/api/general#build-info"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#build-info"}]
sources: [{"chunkId":"reference/api/general#build-info","url":"/docs/reference/api/general#build-info","anchor":"build-info"}]
---

Returns deployment build information such as version, dashboard and external URLs, deployment ID, provisioner/agent API versions, and telemetry status.
