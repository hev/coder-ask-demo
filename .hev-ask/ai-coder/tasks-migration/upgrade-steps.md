---
id: "ai-coder/tasks-migration#upgrade-steps"
title: "Tasks Migration Guide"
heading: "Upgrade Steps"
group: "Run AI Coding Agents in Coder"
order: 979
url: "/docs/ai-coder/tasks-migration#upgrade-steps"
anchor: "upgrade-steps"
terms: ["upgrade","steps","lists","migrate","tasks","template","format","update","coder","terraform","provider","required","minimum","define","task","resource","data","source","agent","module","version","prompt","instead","parameter","output","providers","claude","code","registry","value","least","requiredproviders","coderaitask","codertask","respective","provide","aiprompt","coderparameter","appid","taskappid"]
hash: "792913f548d16cf03eaecc364e8ef0aa374e2e49871fc8a119e2a38e953b9340"
mode: "agent-primary"
facts: [{"kind":"code","literal":"terraform {\n  required_providers {\n    coder = {\n      source = \"coder/coder\"\n-      version = \"x.y.z\"\n+      version = \"\u003e= 2.13\"\n    }\n  }\n}","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"code","literal":"+data \"coder_task\" \"me\" {}\n+resource \"coder_ai_task\" \"task\" {}","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"code","literal":"module \"claude-code\" {\n  source              = \"registry.coder.com/coder/claude-code/coder\"\n-  version             = \"4.0.0\"\n+  version             = \"4.0.0\"\n    ...\n-  ai_prompt           = data.coder_parameter.ai_prompt.value\n+  ai_prompt           = data.coder_task.me.prompt\n}","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"code","literal":"resource \"coder_ai_task\" \"task\" {\n+ app_id = module.claude-code.task_app_id\n}","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"code","literal":"coder_ai_task","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"code","literal":"coder_task","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"code","literal":"claude-code","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"code","literal":"data.coder_task.me.prompt","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"code","literal":"app_id","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"code","literal":"task_app_id","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"value","literal":"2.13.0","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/tasks-migration#upgrade-steps"},{"kind":"value","literal":"4.0.0","chunkId":"ai-coder/tasks-migration#upgrade-steps"}]
sources: [{"chunkId":"ai-coder/tasks-migration#upgrade-steps","url":"/docs/ai-coder/tasks-migration#upgrade-steps","anchor":"upgrade-steps"}]
---

Lists the steps to migrate a Tasks template to the new format: update the Coder Terraform provider to the required minimum, define the Task resource and task data source, update the agent module version and source the prompt from the task data source instead of the old parameter, and set the Task resource's app-id to the module's task app output.
