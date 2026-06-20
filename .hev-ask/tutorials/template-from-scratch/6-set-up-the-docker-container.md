---
id: "tutorials/template-from-scratch#6-set-up-the-docker-container"
title: "Write a Template from Scratch"
heading: "6. Set up the Docker container"
group: "Tutorials"
order: 2702
url: "/docs/tutorials/template-from-scratch#6-set-up-the-docker-container"
anchor: "6-set-up-the-docker-container"
terms: ["docker","container","define","image","built","earlier","dockerfile","resource","created","only","workspace","started","runs","agent","init","script","sets","token","mounts","persistent","home","volume","main","name","coder","data","build","context","args","user","local","username","triggers","sha1","join","fileset","path","module","filesha1","start"]
hash: "4bf87b3e04743db2705c5d0861aeecf8a84da6e861168448337b3038bb04f497"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"docker_image\" \"main\" {\n  name = \"coder-${data.coder_workspace.me.id}\"\n  build {\n    context = \"./build\"\n    build_args = {\n      USER = local.username\n    }\n  }\n  triggers = {\n    dir_sha1 = sha1(join(\"\", [for f in fileset(path.module, \"build/*\") : filesha1(f)]))\n  }\n}","chunkId":"tutorials/template-from-scratch#6-set-up-the-docker-container"},{"kind":"code","literal":"docker_image","chunkId":"tutorials/template-from-scratch#6-set-up-the-docker-container"},{"kind":"code","literal":"build/Dockerfile","chunkId":"tutorials/template-from-scratch#6-set-up-the-docker-container"},{"kind":"code","literal":"docker_container","chunkId":"tutorials/template-from-scratch#6-set-up-the-docker-container"},{"kind":"code","literal":"coder_workspace","chunkId":"tutorials/template-from-scratch#6-set-up-the-docker-container"},{"kind":"code","literal":"start_count","chunkId":"tutorials/template-from-scratch#6-set-up-the-docker-container"}]
sources: [{"chunkId":"tutorials/template-from-scratch#6-set-up-the-docker-container","url":"/docs/tutorials/template-from-scratch#6-set-up-the-docker-container","anchor":"6-set-up-the-docker-container"}]
---

Define the Docker image built from the earlier Dockerfile and a Docker container resource that is created only when the workspace is started, runs the agent init script, sets the agent token, and mounts the persistent home volume.
