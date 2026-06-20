---
id: "admin/provisioners/manage-provisioner-jobs#troubleshoot-provisioner-jobs"
title: "Manage Provisioner Jobs"
heading: "Troubleshoot provisioner jobs"
group: "Administration"
order: 333
url: "/docs/admin/provisioners/manage-provisioner-jobs#troubleshoot-provisioner-jobs"
anchor: "troubleshoot-provisioner-jobs"
terms: ["troubleshoot","provisioner","jobs","provides","steps","identify","problematic","daemons","filter","pending","dashboard","look","repeated","failures","template","mismatches","cancel","coder","list","fail","slow","workspace","creation","number","reasons","follow","these","status","multiple","failed","through"]
hash: "449acc0b6abbeac375d1666fb83ca4a39817a1cfe1fe63f92954873c50d5364c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder provisioner jobs list -s pending","chunkId":"admin/provisioners/manage-provisioner-jobs#troubleshoot-provisioner-jobs"},{"kind":"code","literal":"coder provisioner jobs cancel \u003cjob-id\u003e","chunkId":"admin/provisioners/manage-provisioner-jobs#troubleshoot-provisioner-jobs"},{"kind":"code","literal":"pending","chunkId":"admin/provisioners/manage-provisioner-jobs#troubleshoot-provisioner-jobs"}]
sources: [{"chunkId":"admin/provisioners/manage-provisioner-jobs#troubleshoot-provisioner-jobs","url":"/docs/admin/provisioners/manage-provisioner-jobs#troubleshoot-provisioner-jobs","anchor":"troubleshoot-provisioner-jobs"}]
---

Provides steps to identify problematic provisioner jobs or daemons: filter for pending jobs in the dashboard or CLI, look for daemons with repeated failures and for template-tag mismatches, and cancel the job via the dashboard or CLI.
