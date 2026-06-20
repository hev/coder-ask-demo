---
id: "admin/users/github-auth#default-configuration"
title: "GitHub Authentication"
heading: "Default Configuration"
group: "Administration"
order: 591
url: "/docs/admin/users/github-auth#default-configuration"
anchor: "default-configuration"
terms: ["default","configuration","explains","coder","managed","github","warns","grants","company","access","data","notes","settings","allowing","additional","sign","limiting","specific","organizations","requires","device","flow","oauth2","allow","signups","true","allowed","orgs","false","step","configure","oauth","application","important","installation","organization","production","environments","strongly","recommend"]
hash: "aa3b572c7f91788fb917ca2f4d2c93a3db11eae78e7dd934725964f9f01f402c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_OAUTH2_GITHUB_ALLOW_SIGNUPS=true","chunkId":"admin/users/github-auth#default-configuration"},{"kind":"code","literal":"CODER_OAUTH2_GITHUB_ALLOWED_ORGS=\"your-org\"","chunkId":"admin/users/github-auth#default-configuration"},{"kind":"code","literal":"CODER_OAUTH2_GITHUB_DEVICE_FLOW=false","chunkId":"admin/users/github-auth#default-configuration"},{"kind":"value","literal":"step-1-configure-the-oauth-application-in-github","chunkId":"admin/users/github-auth#default-configuration"},{"kind":"value","literal":"github.com","chunkId":"admin/users/github-auth#default-configuration"}]
sources: [{"chunkId":"admin/users/github-auth#default-configuration","url":"/docs/admin/users/github-auth#default-configuration","anchor":"default-configuration"}]
---

Explains how to use the default Coder-managed GitHub app, warns that it grants Coder the company access to your org's GitHub data, and notes the settings for allowing additional sign-ups and limiting them to specific organizations. The default app requires device flow.
