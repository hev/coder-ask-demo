---
id: "user-guides/workspace-access#ssh"
title: "Access Workspaces"
heading: "SSH"
group: "User Guides"
order: 2777
url: "/docs/user-guides/workspace-access#ssh"
anchor: "ssh"
terms: ["describes","connecting","either","through","coder","picks","optimal","path","configuring","standard","client","full","functionality","covers","logging","generating","config","including","option","preview","changes","before","applying","workspace","login","accessurl","should","able","example","running","workspacename","name","myenv","connection","determined","deployment","networking","configuration","configure","plain"]
hash: "0198b5981ccb7b87cf5de52088eebc2f979ac0043b3347f4fc2999f14cc3a8ed"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder ssh my-workspace","chunkId":"user-guides/workspace-access#ssh"},{"kind":"code","literal":"coder login \u003caccessURL\u003e","chunkId":"user-guides/workspace-access#ssh"},{"kind":"code","literal":"coder config-ssh","chunkId":"user-guides/workspace-access#ssh"},{"kind":"code","literal":"coder config-ssh --dry-run","chunkId":"user-guides/workspace-access#ssh"},{"kind":"code","literal":"You should now be able to ssh into your workspace.\n   For example, try running:\n\n   $ ssh coder.\u003cworkspaceName\u003e","chunkId":"user-guides/workspace-access#ssh"},{"kind":"code","literal":"coder ssh","chunkId":"user-guides/workspace-access#ssh"},{"kind":"code","literal":"ssh coder.\u003cworkspace_name\u003e","chunkId":"user-guides/workspace-access#ssh"},{"kind":"code","literal":"ssh coder.myEnv","chunkId":"user-guides/workspace-access#ssh"},{"kind":"code","literal":"myEnv","chunkId":"user-guides/workspace-access#ssh"}]
sources: [{"chunkId":"user-guides/workspace-access#ssh","url":"/docs/user-guides/workspace-access#ssh","anchor":"ssh"}]
---

Describes connecting over SSH, either through the Coder CLI which picks the optimal path, or by configuring a standard SSH client for full SSH functionality. Covers logging in and generating SSH config, including a dry-run option to preview changes before applying.
