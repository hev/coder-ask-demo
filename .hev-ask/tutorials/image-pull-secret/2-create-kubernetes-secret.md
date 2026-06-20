---
id: "tutorials/image-pull-secret#2-create-kubernetes-secret"
title: "Template ImagePullSecrets"
heading: "2. Create Kubernetes Secret"
group: "Tutorials"
order: 2648
url: "/docs/tutorials/image-pull-secret#2-create-kubernetes-secret"
anchor: "2-create-kubernetes-secret"
terms: ["create","kubernetes","secret","docker","config","json","file","cluster","workspaces","inspect","decode","confirm","credentials","stored","correctly","kubectl","generic","regcred","dockerconfigjson","path","type","namespace","output","jsonpath","data","base64","auths","private","registry","username","ericpaulsen","password","xxxx","auth","below","command","intend","coder","contents","should"]
hash: "3bb6f04ca4750bf8938cafb8dfe0e8b82e5f2211089085fb208dda4630506739"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl create secret generic regcred \\\n  --from-file=.dockerconfigjson=\u003cpath-to-docker-config.json\u003e \\\n  --type=kubernetes.io/dockerconfigjson \\\n  --namespace=\u003cworkspaces-namespace\u003e","chunkId":"tutorials/image-pull-secret#2-create-kubernetes-secret"},{"kind":"code","literal":"kubectl get secret -n \u003cworkspaces-namespace\u003e regcred --output=\"jsonpath={.data.\\.dockerconfigjson}\" | base64 --decode","chunkId":"tutorials/image-pull-secret#2-create-kubernetes-secret"},{"kind":"code","literal":"{\n    \"auths\": {\n        \"your.private.registry.com\": {\n            \"username\": \"ericpaulsen\",\n            \"password\": \"xxxx\",\n            \"auth\": \"c3R...zE2\"\n        }\n    }\n}","chunkId":"tutorials/image-pull-secret#2-create-kubernetes-secret"},{"kind":"code","literal":"kubectl","chunkId":"tutorials/image-pull-secret#2-create-kubernetes-secret"}]
sources: [{"chunkId":"tutorials/image-pull-secret#2-create-kubernetes-secret","url":"/docs/tutorials/image-pull-secret#2-create-kubernetes-secret","anchor":"2-create-kubernetes-secret"}]
---

Create a Kubernetes docker-config secret from that JSON file in the cluster where workspaces run, then inspect and decode it to confirm the credentials are stored correctly.
