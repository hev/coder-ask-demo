---
id: "ai-coder/agents/platform-controls/template-optimization#design-template-parameters-for-automation"
title: "Template Optimization"
heading: "Design template parameters for automation"
group: "Run AI Coding Agents in Coder"
order: 791
url: "/docs/ai-coder/agents/platform-controls/template-optimization#design-template-parameters-for-automation"
anchor: "design-template-parameters-for-automation"
terms: ["design","template","parameters","automation","advises","designing","agent","fill","unattended","keep","simple","sensible","defaults","required","fields","write","specific","natural","language","display","names","descriptions","explain","option","avoid","opaque","identifiers","human","readable","labels","mapping","terraform","locals","data","coder","parameter","region","name","deployment","type"]
hash: "517c8398f26e00fa388afcb2ef24b87e863eecbace9e66d5393034bc26e5bdf4"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_parameter\" \"region\" {\n  name         = \"region\"\n  display_name = \"Deployment Region\"\n  type         = \"string\"\n  description  = \"AWS region for the workspace. Use us-east-1 for the payments service or eu-west-1 for GDPR-regulated workloads.\"\n  default      = \"us-east-1\"\n}","chunkId":"ai-coder/agents/platform-controls/template-optimization#design-template-parameters-for-automation"},{"kind":"code","literal":"display_name","chunkId":"ai-coder/agents/platform-controls/template-optimization#design-template-parameters-for-automation"},{"kind":"code","literal":"description","chunkId":"ai-coder/agents/platform-controls/template-optimization#design-template-parameters-for-automation"},{"kind":"code","literal":"ami-0abcdef1234567890","chunkId":"ai-coder/agents/platform-controls/template-optimization#design-template-parameters-for-automation"},{"kind":"code","literal":"subnet-12345","chunkId":"ai-coder/agents/platform-controls/template-optimization#design-template-parameters-for-automation"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/template-optimization#design-template-parameters-for-automation","url":"/docs/ai-coder/agents/platform-controls/template-optimization#design-template-parameters-for-automation","anchor":"design-template-parameters-for-automation"}]
---

Advises designing template parameters so the agent can fill them in unattended: keep them simple with sensible defaults and few required fields, write specific natural-language display names and descriptions that explain when to use each option, and avoid opaque identifiers by using human-readable labels or mapping them with Terraform locals.
