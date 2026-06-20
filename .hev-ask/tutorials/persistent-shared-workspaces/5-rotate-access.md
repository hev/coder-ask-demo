---
id: "tutorials/persistent-shared-workspaces#5-rotate-access"
title: "Persistent Shared Workspaces"
heading: "5. Rotate access"
group: "Tutorials"
order: 2656
url: "/docs/tutorials/persistent-shared-workspaces#5-rotate-access"
anchor: "5-rotate-access"
terms: ["rotate","access","team","membership","changes","removing","outgoing","users","adding","incoming","ones","noting","workspace","must","restarted","removal","take","effect","check","current","sharing","status","command","remove","user","coder","oncall","alice","share","carol","important","verify","time"]
hash: "d286da0cd1cf0881ae9f84ef9d7fcfaaade200a89ce47840fe594d63422f0c2d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Remove outgoing user\ncoder sharing remove oncall-sre/oncall-workspace --user alice\n\n# Add incoming user\ncoder sharing share oncall-sre/oncall-workspace --user carol","chunkId":"tutorials/persistent-shared-workspaces#5-rotate-access"},{"kind":"code","literal":"coder sharing status oncall-sre/oncall-workspace","chunkId":"tutorials/persistent-shared-workspaces#5-rotate-access"}]
sources: [{"chunkId":"tutorials/persistent-shared-workspaces#5-rotate-access","url":"/docs/tutorials/persistent-shared-workspaces#5-rotate-access","anchor":"5-rotate-access"}]
---

Rotate access as team membership changes by removing outgoing users and adding incoming ones, noting that the workspace must be restarted for a removal to take effect, and check current access with the sharing status command.
