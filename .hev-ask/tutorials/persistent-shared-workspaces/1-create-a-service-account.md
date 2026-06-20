---
id: "tutorials/persistent-shared-workspaces#1-create-a-service-account"
title: "Persistent Shared Workspaces"
heading: "1. Create a service account"
group: "Tutorials"
order: 2652
url: "/docs/tutorials/persistent-shared-workspaces#1-create-a-service-account"
anchor: "1-create-a-service-account"
terms: ["create","service","account","dedicated","shared","workspace","there","personal","credentials","expose","environment","unaffected","individual","users","leave","call","example","substitute","name","fits","case","coder","username","oncall","accounts","human","intended","automation","ownership","because","user","owns","affected","leaves","team","organization"]
hash: "03e8d4d557616aa0e99e62061ecc1bcf3539bcf5f3cf3b08929094153ec18fa5"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# On-call example — substitute a name that fits your use case\ncoder users create \\\n  --username oncall-sre \\\n  --service-account","chunkId":"tutorials/persistent-shared-workspaces#1-create-a-service-account"}]
sources: [{"chunkId":"tutorials/persistent-shared-workspaces#1-create-a-service-account","url":"/docs/tutorials/persistent-shared-workspaces#1-create-a-service-account","anchor":"1-create-a-service-account"}]
---

Create a dedicated service account to own the shared workspace so there are no personal credentials to expose and the environment is unaffected when individual users leave.
