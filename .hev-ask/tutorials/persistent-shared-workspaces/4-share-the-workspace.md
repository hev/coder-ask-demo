---
id: "tutorials/persistent-shared-workspaces#4-share-the-workspace"
title: "Persistent Shared Workspaces"
heading: "4. Share the workspace"
group: "Tutorials"
order: 2655
url: "/docs/tutorials/persistent-shared-workspaces#4-share-the-workspace"
anchor: "4-share-the-workspace"
terms: ["share","workspace","sharing","command","grant","users","default","role","connect","start","stop","view","logs","admin","adds","renaming","updating","inviting","others","multiple","entire","coder","group","once","optionally","syncing","identity","provider","oncall","user","alice","access","need","gives","allows","connection","apps","starting","stopping","viewing"]
hash: "2502053f836c0c58d20781cb111f6d9ac054d293af76fa76ece14670a4848763"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder sharing share oncall-sre/oncall-workspace --user alice","chunkId":"tutorials/persistent-shared-workspaces#4-share-the-workspace"},{"kind":"code","literal":"coder sharing share oncall-sre/oncall-workspace --user alice:admin","chunkId":"tutorials/persistent-shared-workspaces#4-share-the-workspace"},{"kind":"code","literal":"coder sharing share oncall-sre/oncall-workspace --user alice:admin,bob","chunkId":"tutorials/persistent-shared-workspaces#4-share-the-workspace"},{"kind":"code","literal":"coder sharing share oncall-sre/oncall-workspace --group sre-oncall","chunkId":"tutorials/persistent-shared-workspaces#4-share-the-workspace"},{"kind":"code","literal":"coder sharing share","chunkId":"tutorials/persistent-shared-workspaces#4-share-the-workspace"},{"kind":"code","literal":"alice","chunkId":"tutorials/persistent-shared-workspaces#4-share-the-workspace"},{"kind":"code","literal":"use","chunkId":"tutorials/persistent-shared-workspaces#4-share-the-workspace"},{"kind":"code","literal":"admin","chunkId":"tutorials/persistent-shared-workspaces#4-share-the-workspace"}]
sources: [{"chunkId":"tutorials/persistent-shared-workspaces#4-share-the-workspace","url":"/docs/tutorials/persistent-shared-workspaces#4-share-the-workspace","anchor":"4-share-the-workspace"}]
---

Use the sharing command to grant users the default use role (connect, start/stop, view logs) or the admin role (which adds renaming, updating, and inviting others), and share with multiple users or an entire Coder group at once, optionally syncing the group from your identity provider.
