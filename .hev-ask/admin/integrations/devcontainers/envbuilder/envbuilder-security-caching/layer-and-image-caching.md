---
id: "admin/integrations/devcontainers/envbuilder/envbuilder-security-caching#layer-and-image-caching"
title: "Security and caching"
heading: "Layer and image caching"
group: "Administration"
order: 164
url: "/docs/admin/integrations/devcontainers/envbuilder/envbuilder-security-caching#layer-and-image-caching"
anchor: "layer-and-image-caching"
terms: ["layer","image","caching","explains","forms","speed","container","builds","fetches","existing","layers","remote","registry","skips","build","entirely","requires","push","access","uses","envbuilder","terraform","provider","detect","resume","previously","built","cached","github","improve","times","containers","there","main","caches","individual","pushes","building","check","these"]
hash: "7cf017d1e836ce1859203548519c7a8e3ab3294c2ad1fedd8cba4a8876061384"
mode: "agent-primary"
facts: [{"kind":"code","literal":"envbuilder_cached_image","chunkId":"admin/integrations/devcontainers/envbuilder/envbuilder-security-caching#layer-and-image-caching"},{"kind":"value","literal":"github.com","chunkId":"admin/integrations/devcontainers/envbuilder/envbuilder-security-caching#layer-and-image-caching"},{"kind":"value","literal":"caching.md","chunkId":"admin/integrations/devcontainers/envbuilder/envbuilder-security-caching#layer-and-image-caching"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/integrations/devcontainers/envbuilder/envbuilder-security-caching#layer-and-image-caching"}]
sources: [{"chunkId":"admin/integrations/devcontainers/envbuilder/envbuilder-security-caching#layer-and-image-caching","url":"/docs/admin/integrations/devcontainers/envbuilder/envbuilder-security-caching#layer-and-image-caching","anchor":"layer-and-image-caching"}]
---

Explains two caching forms to speed dev container builds: layer caching, which fetches pre-existing layers from a remote registry, and image caching, which skips the build entirely. Image caching requires push access to a registry and uses the Envbuilder Terraform provider to detect and resume from a previously built cached image.
