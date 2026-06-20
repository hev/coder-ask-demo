---
id: "admin/external-auth#git-authentication-in-workspaces"
title: "External Authentication"
heading: "Git Authentication in Workspaces"
group: "Administration"
order: 93
url: "/docs/admin/external-auth#git-authentication-in-workspaces"
anchor: "git-authentication-in-workspaces"
terms: ["authentication","workspaces","describes","coder","automatically","authenticates","operations","preferring","external","auth","oauth","tokens","https","askpass","mechanism","falling","back","keys","urls","explains","generates","injects","user","provider","access","token","defined","publickey","github","organization","repo","random","string","gitssh","docs","gitlab","provides","automatic","through","specific"]
hash: "78cc00b00b5508b79329dac0cb726c399aa246caedbd1b57a0cb31501ae7a10e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder external-auth access-token \u003cUSER_DEFINED_ID\u003e","chunkId":"admin/external-auth#git-authentication-in-workspaces"},{"kind":"code","literal":"coder publickey","chunkId":"admin/external-auth#git-authentication-in-workspaces"},{"kind":"code","literal":"git@github.com:organization/repo.git","chunkId":"admin/external-auth#git-authentication-in-workspaces"},{"kind":"code","literal":"GIT_ASKPASS","chunkId":"admin/external-auth#git-authentication-in-workspaces"},{"kind":"code","literal":"https://github.com/organization/repo.git","chunkId":"admin/external-auth#git-authentication-in-workspaces"},{"kind":"code","literal":"/tmp/coder.\u003crandom-string\u003e/coder","chunkId":"admin/external-auth#git-authentication-in-workspaces"},{"kind":"code","literal":"coder gitssh","chunkId":"admin/external-auth#git-authentication-in-workspaces"},{"kind":"code","literal":"ssh","chunkId":"admin/external-auth#git-authentication-in-workspaces"},{"kind":"value","literal":"docs.github.com","chunkId":"admin/external-auth#git-authentication-in-workspaces"},{"kind":"value","literal":"docs.gitlab.com","chunkId":"admin/external-auth#git-authentication-in-workspaces"}]
sources: [{"chunkId":"admin/external-auth#git-authentication-in-workspaces","url":"/docs/admin/external-auth#git-authentication-in-workspaces","anchor":"git-authentication-in-workspaces"}]
---

Describes how Coder automatically authenticates Git operations in workspaces, preferring external-auth OAuth tokens for HTTPS operations via the Git askpass mechanism and falling back to SSH keys for SSH URLs. Explains how Coder generates and injects an SSH key per user and how to add that key to a Git provider.
