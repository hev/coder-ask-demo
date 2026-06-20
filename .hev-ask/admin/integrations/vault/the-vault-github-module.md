---
id: "admin/integrations/vault#the-vault-github-module"
title: "Hashicorp Vault"
heading: "The vault-github module"
group: "Administration"
order: 225
url: "/docs/admin/integrations/vault#the-vault-github-module"
anchor: "the-vault-github-module"
terms: ["vault","github","module","describes","terraform","authenticates","token","obtained","through","coder","existing","external","authentication","installs","workspace","users","fetch","secrets","source","registry","modules","version","agent","example","addr","https","auth","namespace","mount","name","secret","allows","authenticate","uses","following","code","configuration","agentid","coderagent","vaultaddr"]
hash: "a37c8e6795d95708572c3c50309215023bf0dec13875129129ea12d7770b1d3a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"vault\" {\n  source               = \"registry.coder.com/modules/vault-github/coder\"\n  version              = \"1.0.7\"\n  agent_id             = coder_agent.example.id\n  vault_addr           = \"https://vault.example.com\"\n  coder_github_auth_id = \"my-github-auth-id\"\n}","chunkId":"admin/integrations/vault#the-vault-github-module"},{"kind":"code","literal":"vault kv get -namespace=YOUR_NAMESPACE -mount=MOUNT_NAME SECRET_NAME","chunkId":"admin/integrations/vault#the-vault-github-module"},{"kind":"code","literal":"vault-github","chunkId":"admin/integrations/vault#the-vault-github-module"},{"kind":"code","literal":"vault","chunkId":"admin/integrations/vault#the-vault-github-module"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/integrations/vault#the-vault-github-module"}]
sources: [{"chunkId":"admin/integrations/vault#the-vault-github-module","url":"/docs/admin/integrations/vault#the-vault-github-module","anchor":"the-vault-github-module"}]
---

Describes the vault-github Terraform module, which authenticates to Vault using a GitHub token obtained through Coder's existing GitHub external authentication. The module installs and authenticates the Vault CLI in the workspace so users can fetch secrets.
