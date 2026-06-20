---
id: "reference#use-cases"
title: "Reference"
heading: "Use cases"
group: "Reference"
order: 1110
url: "/docs/reference#use-cases"
anchor: "use-cases"
terms: ["cases","surveys","common","automation","managing","users","groups","templates","terraform","workspace","agent","tokens","send","custom","logs","report","activity","keep","long","running","workspaces","alive","curl","patch","https","coder","example","workspaceagents","session","token","created","date","level","info","output","restoring","snapshot","registry","github","strive"]
hash: "8c5838599bde8085e0d07caa48d9ba389332f6879db291be040f8a9d327f793f"
mode: "source-primary"
facts: [{"kind":"code","literal":"curl -X PATCH https://coder.example.com/api/v2/workspaceagents/me/logs \\\n  -H \"Coder-Session-Token: $CODER_AGENT_TOKEN\" \\\n  -d \"{\n  \\\"logs\\\": [\n    {\n      \\\"created_at\\\": \\\"$(date -u +'%Y-%m-%dT%H:%M:%SZ')\\\",\n      \\\"level\\\": \\\"info\\\",\n      \\\"output\\\": \\\"Restoring workspace from snapshot: 05%...\\\"\n    }\n  ]\n  }\"","chunkId":"reference#use-cases"},{"kind":"value","literal":"registry.terraform.io","chunkId":"reference#use-cases"},{"kind":"value","literal":"e.g","chunkId":"reference#use-cases"},{"kind":"value","literal":"github.com","chunkId":"reference#use-cases"}]
sources: [{"chunkId":"reference#use-cases","url":"/docs/reference#use-cases","anchor":"use-cases"}]
---

Surveys common automation use cases: managing users, groups, and templates via Terraform or CLI, and using workspace-agent tokens to send custom logs and report activity to keep long-running workspaces alive.
