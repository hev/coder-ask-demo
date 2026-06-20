---
id: "admin/external-auth#configuration"
title: "External Authentication"
heading: "Configuration"
group: "Administration"
order: 91
url: "/docs/admin/external-auth#configuration"
anchor: "configuration"
terms: ["configuration","explains","configure","external","authentication","provider","creating","oauth","application","setting","relevant","environment","variables","including","identifier","must","match","callback","optional","display","name","icon","surface","button","workspace","template","access","token","data","coder","auth","github","gitlab","azure","devops","bitbucket","cloud","server","other","user"]
hash: "d45870968250e0833fd777e5448e54d50ce6cbaf401597dab23dcebc30fdca54"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_external_auth\" \"\u003cgithub|gitlab|azure-devops|bitbucket-cloud|bitbucket-server|other\u003e\" {\n    id = \"\u003cUSER_DEFINED_ID\u003e\"\n}\n\n# GitHub Example (CODER_EXTERNAL_AUTH_0_ID=\"primary-github\")\n# makes a GitHub authentication token available at data.coder_external_auth.github.access_token\ndata \"coder_external_auth\" \"github\" {\n   id = \"primary-github\"\n}","chunkId":"admin/external-auth#configuration"},{"kind":"code","literal":"coder external-auth access-token \u003cUSER_DEFINED_ID\u003e","chunkId":"admin/external-auth#configuration"},{"kind":"code","literal":"CODER_EXTERNAL_AUTH_0_ID","chunkId":"admin/external-auth#configuration"},{"kind":"code","literal":"redirect URI is not valid","chunkId":"admin/external-auth#configuration"},{"kind":"code","literal":"CODER_EXTERNAL_AUTH_0_ID=\"primary-github\"","chunkId":"admin/external-auth#configuration"},{"kind":"code","literal":"https://example.com/external-auth/primary-github/callback","chunkId":"admin/external-auth#configuration"},{"kind":"code","literal":"external-auth","chunkId":"admin/external-auth#configuration"}]
sources: [{"chunkId":"admin/external-auth#configuration","url":"/docs/admin/external-auth#configuration","anchor":"configuration"}]
---

Explains how to configure an external authentication provider by creating an OAuth application and setting the relevant environment variables, including the provider identifier that must match the callback URL, optional display name and icon, how to surface an authentication button in a workspace template, and how to access a token from the workspace CLI.
