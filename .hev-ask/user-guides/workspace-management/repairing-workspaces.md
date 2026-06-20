---
id: "user-guides/workspace-management#repairing-workspaces"
title: "Workspace Management"
heading: "Repairing workspaces"
group: "User Guides"
order: 2865
url: "/docs/user-guides/workspace-management#repairing-workspaces"
anchor: "repairing-workspaces"
terms: ["repairing","workspaces","explains","workspace","whose","state","drifted","template","entering","input","variables","update","command","query","filters","find","affected","last","resort","admin","manually","pull","push","terraform","risks","corruption","deleted","resources","coder","name","always","prompt","username","make","changes","owner","status","running","githubusercontent","following"]
hash: "1576fe73834ce03a71c34a40eebc6b5adee7015a501953565a68bf25806a0b0b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder update \u003cyour workspace name\u003e --always-prompt","chunkId":"user-guides/workspace-management#repairing-workspaces"},{"kind":"code","literal":"coder state pull \u003cusername\u003e/\u003cworkspace name\u003e\n# Make changes\ncoder state push \u003cusername\u003e/\u003cworkspace name\u003e","chunkId":"user-guides/workspace-management#repairing-workspaces"},{"kind":"code","literal":"owner:me","chunkId":"user-guides/workspace-management#repairing-workspaces"},{"kind":"code","literal":"status:running","chunkId":"user-guides/workspace-management#repairing-workspaces"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"user-guides/workspace-management#repairing-workspaces"},{"kind":"value","literal":"v2.34.3","chunkId":"user-guides/workspace-management#repairing-workspaces"},{"kind":"value","literal":"template-variables.png","chunkId":"user-guides/workspace-management#repairing-workspaces"}]
sources: [{"chunkId":"user-guides/workspace-management#repairing-workspaces","url":"/docs/user-guides/workspace-management#repairing-workspaces","anchor":"repairing-workspaces"}]
---

Explains repairing a workspace whose state has drifted from its template by re-entering template input variables with an update command, and using UI or query filters to find affected workspaces. As a last resort, an admin can manually pull and push the Terraform state, which risks state corruption or deleted resources.
