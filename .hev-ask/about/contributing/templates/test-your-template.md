---
id: "about/contributing/templates#test-your-template"
title: "Templates"
heading: "Test your template"
group: "About"
order: 80
url: "/docs/about/contributing/templates#test-your-template"
anchor: "test-your-template"
terms: ["test","template","explains","locally","pushing","coder","creating","workspace","gives","validation","checklist","covering","provisioning","agent","connectivity","modules","access","networking","metadata","documentation","navigate","directory","registry","username","templates","name","push","testing","create","local","before","submitting","verify","provisions","successfully","connects","properly","work","correctly","code"]
hash: "7bf3b90bc0f2c8df1ea60d527ed47bfe0c5f24479c51a70840bbc550c08cc291"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Navigate to your template directory\ncd registry/[your-username]/templates/[template-name]\n\n# Push to Coder for testing\ncoder templates push test-template -d .\n\n# Create a test workspace\ncoder create test-workspace --template test-template","chunkId":"about/contributing/templates#test-your-template"}]
sources: [{"chunkId":"about/contributing/templates#test-your-template","url":"/docs/about/contributing/templates#test-your-template","anchor":"test-your-template"}]
---

Explains how to test a template locally by pushing it to Coder and creating a test workspace, and gives a validation checklist covering provisioning, agent connectivity, modules, IDE access, networking, metadata, and documentation.
