---
id: "install/registry-mirror-artifactory#caching-behavior"
title: "Mirror Coder Registry with Artifactory"
heading: "Caching Behavior"
group: "Tutorials"
order: 1056
url: "/docs/install/registry-mirror-artifactory#caching-behavior"
anchor: "caching-behavior"
terms: ["caching","behavior","explains","artifactory","lazy","modules","cached","first","request","recommends","warming","cache","while","online","fully","gapped","deployments","terraform","init","coder","registry","uses","meaning","warm","connected","internet","create","test","template","references","need","trigger","downloads","verify","appear","under","once","remain","available","even"]
hash: "1ca261d57f29a8a2af0401a4817417b4e1d761b656acfbfc4c31eee3789e4a0b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"terraform init","chunkId":"install/registry-mirror-artifactory#caching-behavior"},{"kind":"code","literal":"coder-registry-cache","chunkId":"install/registry-mirror-artifactory#caching-behavior"}]
sources: [{"chunkId":"install/registry-mirror-artifactory#caching-behavior","url":"/docs/install/registry-mirror-artifactory#caching-behavior","anchor":"caching-behavior"}]
---

Explains Artifactory's lazy caching, where modules are cached on first request, and recommends pre-warming the cache while online for fully air-gapped deployments.
