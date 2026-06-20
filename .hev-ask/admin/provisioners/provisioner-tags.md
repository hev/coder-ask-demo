---
id: "admin/provisioners#provisioner-tags"
title: "External Provisioners"
heading: "Provisioner Tags"
group: "Administration"
order: 325
url: "/docs/admin/provisioners#provisioner-tags"
anchor: "provisioner-tags"
terms: ["provisioner","tags","explains","control","provisioners","pick","build","jobs","carry","implicit","scope","owner","organization","user","plus","optional","explicit","runs","only","matching","untagged","present","recommends","running","stuck","pending","notes","rules","worked","table","test","count","coderd","provisionerdserver","testacquirer","matchtags","gentable","uuid","coder","workspace"]
hash: "729ccd5ea03cc1c51dcc24699130843eae908eb1f07e63df1ca737b601ebe68c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"\u003e go test -v -count=1 ./coderd/provisionerdserver/ -test.run='^TestAcquirer_MatchTags/GenTable$'\n\u003e","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"scope","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"owner","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"scope=organization owner=\"\"","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"scope=user owner=\u003cuuid\u003e","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"coder_workspace_tags","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"environment=on_prem","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"datacenter=chicago","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"environment=on_prem datacenter=chicago","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"environment","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"datacenter","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"code","literal":"scope=user","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"value","literal":"provisioner-tags.png","chunkId":"admin/provisioners#provisioner-tags"},{"kind":"value","literal":"github.com","chunkId":"admin/provisioners#provisioner-tags"}]
sources: [{"chunkId":"admin/provisioners#provisioner-tags","url":"/docs/admin/provisioners#provisioner-tags","anchor":"provisioner-tags"}]
---

Explains provisioner tags, which control which provisioners pick up which build jobs. Provisioners carry implicit scope and owner tags (organization or user) plus optional explicit tags, and a job runs on a provisioner only if it has no explicit tags matching an untagged provisioner, or its explicit tags are all present on the provisioner. Recommends running an untagged provisioner so untagged jobs are not stuck pending, and notes the matching rules with a worked table.
