---
id: "admin/setup#wildcard-access-url"
title: "Setup"
heading: "Wildcard access URL"
group: "Administration"
order: 374
url: "/docs/admin/setup#wildcard-access-url"
anchor: "wildcard-access-url"
terms: ["wildcard","access","explains","needed","dashboard","port","forwarding","serving","apps","absolute","paths","must","point","subdomain","resolving","coder","warns","against","level","domain","because","browsers","reject","cookies","covers","supplying","certificates","both","root","domains","advises","disabling","path","based","security","once","enabled","example","workspaces","secretnames"]
hash: "cc6e998fb210147abf44f00fc62534d3efbfc823bfcd630180f4baedb03755c7"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_WILDCARD_ACCESS_URL","chunkId":"admin/setup#wildcard-access-url"},{"kind":"code","literal":"*.coder.example.com","chunkId":"admin/setup#wildcard-access-url"},{"kind":"code","literal":"*.workspaces","chunkId":"admin/setup#wildcard-access-url"},{"kind":"code","literal":"coder.tls.secretNames","chunkId":"admin/setup#wildcard-access-url"},{"kind":"code","literal":"--tls-cert-file","chunkId":"admin/setup#wildcard-access-url"},{"kind":"code","literal":"--tls-key-file","chunkId":"admin/setup#wildcard-access-url"},{"kind":"value","literal":"e.g","chunkId":"admin/setup#wildcard-access-url"},{"kind":"value","literal":"github.com","chunkId":"admin/setup#wildcard-access-url"},{"kind":"value","literal":"values.yaml","chunkId":"admin/setup#wildcard-access-url"}]
sources: [{"chunkId":"admin/setup#wildcard-access-url","url":"/docs/admin/setup#wildcard-access-url","anchor":"wildcard-access-url"}]
---

Explains the wildcard access URL, needed for dashboard port forwarding and serving apps on absolute paths, and that it must point to a wildcard subdomain resolving to Coder. Warns against using a top-level domain because browsers may reject Coder's cookies, covers supplying certificates for both root and wildcard domains, and advises disabling path-based apps for security once enabled.
