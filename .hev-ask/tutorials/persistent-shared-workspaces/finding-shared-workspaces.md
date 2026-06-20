---
id: "tutorials/persistent-shared-workspaces#finding-shared-workspaces"
title: "Persistent Shared Workspaces"
heading: "Finding shared workspaces"
group: "Tutorials"
order: 2658
url: "/docs/tutorials/persistent-shared-workspaces#finding-shared-workspaces"
anchor: "finding-shared-workspaces"
terms: ["finding","shared","workspaces","shows","search","filters","users","list","specific","user","group","coder","true","alice","oncall","find","sharedwithuser","sharedwithgroup"]
hash: "28eb1478118908ad5064baf823f957110836edd4fb0e515ec7e6f473b5b78f6d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# List all workspaces shared with you\ncoder list --search shared:true\n\n# List workspaces shared with a specific user\ncoder list --search shared_with_user:alice\n\n# List workspaces shared with a specific group\ncoder list --search shared_with_group:sre-oncall","chunkId":"tutorials/persistent-shared-workspaces#finding-shared-workspaces"}]
sources: [{"chunkId":"tutorials/persistent-shared-workspaces#finding-shared-workspaces","url":"/docs/tutorials/persistent-shared-workspaces#finding-shared-workspaces","anchor":"finding-shared-workspaces"}]
---

Shows search filters that let users list workspaces shared with them, with a specific user, or with a specific group.
