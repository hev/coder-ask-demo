---
id: "ai-coder/agents/getting-started#step-2-grant-coder-agents-user"
title: "Getting Started"
heading: "Step 2: Grant Coder Agents User"
group: "Run AI Coding Agents in Coder"
order: 737
url: "/docs/ai-coder/agents/getting-started#step-2-grant-coder-agents-user"
anchor: "step-2-grant-coder-agents-user"
terms: ["step","grant","coder","agents","user","explains","granting","role","required","organization","assigned","members","default","while","owners","always","access","covers","individually","through","dashboard","editor","bulk","noting","edit","replaces","member","full","existing","roles","must","preserved","alice","organizations","list","json","select","username","name","unique"]
hash: "c2e08e2d54365c6adf4f3ceff9e7f781fb5dec33df61964229fb6dbd2d3acd21"
mode: "agent-primary"
facts: [{"kind":"code","literal":"ORG=\"my-org\"\nUSER=\"alice\"\nROLES=$(coder organizations members list -O \"$ORG\" -o json \\\n  | jq -r --arg user \"$USER\" \\\n      '.[] | select(.username == $user) | [.roles[].name, \"agents-access\"]\n      | unique | join(\" \")')\n# shellcheck disable=SC2086\ncoder organizations members edit-roles \"$USER\" -O \"$ORG\" $ROLES","chunkId":"ai-coder/agents/getting-started#step-2-grant-coder-agents-user"},{"kind":"code","literal":"ORG=\"my-org\"\ncoder organizations members list -O \"$ORG\" -o json \\\n  | jq -c '.[] | {user_id, roles: [.roles[].name]}' \\\n  | while read -r row; do\n      user_id=$(echo \"$row\" | jq -r '.user_id')\n      roles=$(echo \"$row\" | jq -r '(.roles + [\"agents-access\"]) | unique | join(\" \")')\n      # shellcheck disable=SC2086\n      coder organizations members edit-roles \"$user_id\" -O \"$ORG\" $roles\n    done","chunkId":"ai-coder/agents/getting-started#step-2-grant-coder-agents-user"},{"kind":"code","literal":"edit-roles","chunkId":"ai-coder/agents/getting-started#step-2-grant-coder-agents-user"},{"kind":"code","literal":"agents-access","chunkId":"ai-coder/agents/getting-started#step-2-grant-coder-agents-user"},{"kind":"code","literal":"CODER_ORGANIZATION","chunkId":"ai-coder/agents/getting-started#step-2-grant-coder-agents-user"},{"kind":"code","literal":"-O","chunkId":"ai-coder/agents/getting-started#step-2-grant-coder-agents-user"}]
sources: [{"chunkId":"ai-coder/agents/getting-started#step-2-grant-coder-agents-user","url":"/docs/ai-coder/agents/getting-started#step-2-grant-coder-agents-user","anchor":"step-2-grant-coder-agents-user"}]
---

Explains granting the Coder Agents User role, which is required per organization and not assigned to members by default, while owners always have access. Covers granting it individually through the dashboard role editor and in bulk via the CLI, noting that the CLI edit replaces a member's full org role set so existing roles must be preserved.
