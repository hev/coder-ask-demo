---
id: "tutorials/persistent-shared-workspaces#2-generate-an-api-token-for-the-service-account"
title: "Persistent Shared Workspaces"
heading: "2. Generate an API token for the service account"
group: "Tutorials"
order: 2653
url: "/docs/tutorials/persistent-shared-workspaces#2-generate-an-api-token-for-the-service-account"
anchor: "2-generate-an-api-token-for-the-service-account"
terms: ["generate","token","service","account","long","lived","manage","workspaces","store","securely","secrets","manager","never","distribute","users","reach","workspace","through","sharing","instead","coder","tokens","create","user","oncall","name","automation","lifetime","8760h","behalf","like","vault","important","administration","only","shared","authenticate","themselves"]
hash: "5b37add139d5d1905b0ab7b3b6c130854af712f4f013bf66b2ed1cd9d9b1f3e7"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder tokens create \\\n  --user oncall-sre \\\n  --name oncall-automation \\\n  --lifetime 8760h","chunkId":"tutorials/persistent-shared-workspaces#2-generate-an-api-token-for-the-service-account"},{"kind":"value","literal":"e.g","chunkId":"tutorials/persistent-shared-workspaces#2-generate-an-api-token-for-the-service-account"}]
sources: [{"chunkId":"tutorials/persistent-shared-workspaces#2-generate-an-api-token-for-the-service-account","url":"/docs/tutorials/persistent-shared-workspaces#2-generate-an-api-token-for-the-service-account","anchor":"2-generate-an-api-token-for-the-service-account"}]
---

Generate a long-lived API token for the service account to manage its workspaces, store it securely in a secrets manager, and never distribute it to end users, who reach the workspace through sharing instead.
