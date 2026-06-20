---
id: "tutorials/template-from-scratch#1-create-template-files"
title: "Write a Template from Scratch"
heading: "1. Create template files"
group: "Tutorials"
order: 2697
url: "/docs/tutorials/template-from-scratch#1-create-template-files"
anchor: "1-create-template-files"
terms: ["create","template","files","directory","dockerfile","based","official","ubuntu","image","installs","sudo","curl","adds","root","coder","user","home","uploaded","later","mkdir","tour","build","update","install","lists","useradd","groups","shell","bash","echo","nopasswd","sudoers","chmod","0440","workdir","docker","local","computer","upload","instance"]
hash: "33bcfc46602a5983af1bad514bbc66a96b330189969bf7a7d8ef5ebf616ed31d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"mkdir -p template-tour/build \u0026\u0026 cd $_","chunkId":"tutorials/template-from-scratch#1-create-template-files"},{"kind":"code","literal":"FROM ubuntu\n\nRUN apt-get update \\\n    \u0026\u0026 apt-get install -y \\\n    sudo \\\n    curl \\\n    \u0026\u0026 rm -rf /var/lib/apt/lists/*\n\nARG USER=coder\nRUN useradd --groups sudo --no-create-home --shell /bin/bash ${USER} \\\n    \u0026\u0026 echo \"${USER} ALL=(ALL) NOPASSWD:ALL\" \u003e/etc/sudoers.d/${USER} \\\n    \u0026\u0026 chmod 0440 /etc/sudoers.d/${USER}\nUSER ${USER}\nWORKDIR /home/${USER}","chunkId":"tutorials/template-from-scratch#1-create-template-files"},{"kind":"code","literal":"Dockerfile","chunkId":"tutorials/template-from-scratch#1-create-template-files"},{"kind":"code","literal":"ubuntu","chunkId":"tutorials/template-from-scratch#1-create-template-files"},{"kind":"code","literal":"sudo","chunkId":"tutorials/template-from-scratch#1-create-template-files"},{"kind":"code","literal":"curl","chunkId":"tutorials/template-from-scratch#1-create-template-files"},{"kind":"code","literal":"coder","chunkId":"tutorials/template-from-scratch#1-create-template-files"},{"kind":"value","literal":"hub.docker.com","chunkId":"tutorials/template-from-scratch#1-create-template-files"}]
sources: [{"chunkId":"tutorials/template-from-scratch#1-create-template-files","url":"/docs/tutorials/template-from-scratch#1-create-template-files","anchor":"1-create-template-files"}]
---

Create the template directory and a Dockerfile based on the official Ubuntu image that installs sudo and curl and adds a non-root coder user with a home directory, to be uploaded to Coder later.
