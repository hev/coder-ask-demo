---
id: "admin/provisioners#user-tokens"
title: "External Provisioners"
heading: "User Tokens"
group: "Administration"
order: 328
url: "/docs/admin/provisioners#user-tokens"
anchor: "user-tokens"
terms: ["user","tokens","explains","template","admin","owner","start","provisioners","authenticated","their","account","useful","automation","logging","starting","provisioner","optionally","specific","tags","coder","login","https","environment","kubernetes","role","beneficial","running","note","scoped","also","require","deployment","corresponding"]
hash: "3c2f2c7a51884628a75ffc58ea764a1767ae894a3c38bc3700bb872e64814ccd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder login https://\u003cyour-coder-url\u003e\ncoder provisioner start","chunkId":"admin/provisioners#user-tokens"},{"kind":"code","literal":"coder login https://\u003cyour-coder-url\u003e\ncoder provisioner start \\\n  --tag environment=kubernetes","chunkId":"admin/provisioners#user-tokens"},{"kind":"code","literal":"Template Admin","chunkId":"admin/provisioners#user-tokens"},{"kind":"code","literal":"Owner","chunkId":"admin/provisioners#user-tokens"}]
sources: [{"chunkId":"admin/provisioners#user-tokens","url":"/docs/admin/provisioners#user-tokens","anchor":"user-tokens"}]
---

Explains that a Template Admin or Owner can start provisioners authenticated with their own user account, useful for automation, by logging in and starting the provisioner, optionally with specific tags.
