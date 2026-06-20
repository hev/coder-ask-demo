---
id: "tutorials/image-pull-secret#1-create-docker-config-json-file"
title: "Template ImagePullSecrets"
heading: "1. Create Docker Config JSON File"
group: "Tutorials"
order: 2647
url: "/docs/tutorials/image-pull-secret#1-create-docker-config-json-file"
anchor: "1-create-docker-config-json-file"
terms: ["create","docker","config","json","file","configuration","containing","private","registry","username","password","auths","credentials","replace","actual"]
hash: "56ad2e50ab1143f6fbcb4eedf91453627d91b644bfeb97f03492a97d22bbf36a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n    \"auths\": {\n        \"\u003cyour-registry\u003e\": {\n            \"username\": \"\u003cyour-username\u003e\",\n            \"password\": \"\u003cyour-password\u003e\"\n        }\n    }\n}","chunkId":"tutorials/image-pull-secret#1-create-docker-config-json-file"},{"kind":"code","literal":"\u003cyour-registry\u003e","chunkId":"tutorials/image-pull-secret#1-create-docker-config-json-file"},{"kind":"code","literal":"\u003cyour-username\u003e","chunkId":"tutorials/image-pull-secret#1-create-docker-config-json-file"},{"kind":"code","literal":"\u003cyour-password\u003e","chunkId":"tutorials/image-pull-secret#1-create-docker-config-json-file"}]
sources: [{"chunkId":"tutorials/image-pull-secret#1-create-docker-config-json-file","url":"/docs/tutorials/image-pull-secret#1-create-docker-config-json-file","anchor":"1-create-docker-config-json-file"}]
---

Create a Docker configuration JSON file containing your private registry's URL, username, and password.
