---
id: "tutorials/persistent-shared-workspaces#3-create-the-workspace"
title: "Persistent Shared Workspaces"
heading: "3. Create the workspace"
group: "Tutorials"
order: 2654
url: "/docs/tutorials/persistent-shared-workspaces#3-create-the-workspace"
anchor: "3-create-the-workspace"
terms: ["create","workspace","authenticate","service","account","purpose","built","template","ideally","team","tools","installed","subdomain","apps","enabled","shared","users","reach","based","export","coder","session","token","step","oncall","parameter","defaults","true","design","dedicated","needs","monitoring","dashboards","call","test","runners","access","without","accessing","workspaces"]
hash: "d71cd5fbc2defa7c9d4146f97cba0603d1a68b8a350aa8a73b8d7dfba6a161bb"
mode: "agent-primary"
facts: [{"kind":"code","literal":"export CODER_SESSION_TOKEN=\"\u003ctoken-from-step-2\u003e\"\n\ncoder create oncall-sre/oncall-workspace \\\n  --template your-oncall-template \\\n  --use-parameter-defaults \\\n  --yes","chunkId":"tutorials/persistent-shared-workspaces#3-create-the-workspace"},{"kind":"code","literal":"subdomain = true","chunkId":"tutorials/persistent-shared-workspaces#3-create-the-workspace"},{"kind":"value","literal":"e.g","chunkId":"tutorials/persistent-shared-workspaces#3-create-the-workspace"}]
sources: [{"chunkId":"tutorials/persistent-shared-workspaces#3-create-the-workspace","url":"/docs/tutorials/persistent-shared-workspaces#3-create-the-workspace","anchor":"3-create-the-workspace"}]
---

Authenticate as the service account and create the workspace from a purpose-built template, ideally one with the team's tools pre-installed and subdomain apps enabled so shared users can reach web-based tools.
