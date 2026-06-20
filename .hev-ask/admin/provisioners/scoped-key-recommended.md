---
id: "admin/provisioners#scoped-key-recommended"
title: "External Provisioners"
heading: "Scoped Key (Recommended)"
group: "Administration"
order: 326
url: "/docs/admin/provisioners#scoped-key-recommended"
anchor: "scoped-key-recommended"
terms: ["scoped","recommended","recommends","finely","provisioner","keys","organization","optionally","tags","shows","creating","untagged","jobs","restricted","specific","starting","coder","create","default","successfully","created","save","authentication","token","shown","again","omitted","kubernetes","environment","export","https","daemon","start","recommend","provisioners","match","restrict","specified","keep","reading"]
hash: "aced4bbc4e75511184edd7b6c983cd230f9f308a511bb228620ecf94e13592dd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder provisioner keys create my-key \\\n       --org default\n\n     Successfully created provisioner key   my-key! Save this authentication token, it   will not be shown    again.\n\n     \u003ckey omitted\u003e","chunkId":"admin/provisioners#scoped-key-recommended"},{"kind":"code","literal":"coder provisioner keys create kubernetes-key \\\n       --org default \\\n       --tag environment=kubernetes\n\n     Successfully created provisioner key kubernetes-key! Save this    authentication token, it will not be    shown again.\n\n     \u003ckey omitted\u003e","chunkId":"admin/provisioners#scoped-key-recommended"},{"kind":"code","literal":"export CODER_URL=https://\u003cyour-coder-url\u003e\n   export CODER_PROVISIONER_DAEMON_KEY=\u003ckey\u003e\n   coder provisioner start","chunkId":"admin/provisioners#scoped-key-recommended"},{"kind":"code","literal":"coder provisioner","chunkId":"admin/provisioners#scoped-key-recommended"}]
sources: [{"chunkId":"admin/provisioners#scoped-key-recommended","url":"/docs/admin/provisioners#scoped-key-recommended","anchor":"scoped-key-recommended"}]
---

Recommends finely-scoped provisioner keys, which are scoped to an organization and optionally to a set of tags. Shows creating a key (for untagged jobs or restricted to specific tags) and starting the provisioner with that key.
