---
id: "admin/templates/extending-templates/docker-in-workspaces#envbox"
title: "Docker in Workspaces"
heading: "Envbox"
group: "Administration"
order: 419
url: "/docs/admin/templates/extending-templates/docker-in-workspaces#envbox"
anchor: "envbox"
terms: ["envbox","describes","coder","maintained","image","bundling","sysbox","runtime","runs","outer","privileged","container","managing","unprivileged","inner","workspace","lists","benefits","node","level","install","limit","drawbacks","slower","first","startup","same","kernel","requirements","authenticate","private","registry","kubernetes","pull","secret","create","kubectl","docker","name","server"]
hash: "7a3caf37308e6ba247a566198c8ce2fa1f2193b71c3426f0ff802ff5b4065a3b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Create the secret\n$ kubectl create secret docker-registry \u003cname\u003e \\\n  --docker-server=us.gcr.io \\\n  --docker-username=_json_key \\\n  --docker-password=\"$(cat ./json-key-file.yaml)\" \\\n  --docker-email=\u003cservice-account-email\u003e","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"code","literal":"env {\n  name = \"CODER_IMAGE_PULL_SECRET\"\n  value_from {\n    secret_key_ref {\n      name = \"\u003cname\u003e\"\n      key = \".dockerconfigjson\"\n    }\n  }\n}","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"code","literal":"systemd","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"code","literal":"dockerd","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"code","literal":"sysbox-runc","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"code","literal":"envbox","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"code","literal":"CODER_IMAGE_PULL_SECRET","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"value","literal":"github.com","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"value","literal":"e.g","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"value","literal":"security.md","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"value","literal":"distro-compat.md","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"},{"kind":"value","literal":"kubernetes.io","chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox"}]
sources: [{"chunkId":"admin/templates/extending-templates/docker-in-workspaces#envbox","url":"/docs/admin/templates/extending-templates/docker-in-workspaces#envbox","anchor":"envbox"}]
---

Describes Envbox, a Coder-maintained image bundling the Sysbox runtime that runs an outer privileged container managing an unprivileged inner workspace container; lists its benefits (no node-level runtime install, no pod limit), drawbacks (privileged outer container, slower first startup, same kernel requirements as Sysbox), and how to authenticate to a private registry via a Kubernetes image-pull secret.
