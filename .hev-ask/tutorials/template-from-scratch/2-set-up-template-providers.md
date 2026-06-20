---
id: "tutorials/template-from-scratch#2-set-up-template-providers"
title: "Write a Template from Scratch"
heading: "2. Set up template providers"
group: "Tutorials"
order: 2698
url: "/docs/tutorials/template-from-scratch#2-set-up-template-providers"
anchor: "2-set-up-template-providers"
terms: ["template","providers","terraform","main","file","required","coder","docker","data","sources","provisioner","workspace","owner","expose","state","details","later","steps","environment","variables","manage","storage","source","kreuzwerker","locals","username","name","provider","registry","edit","provision","resources","start","setting","minimum","need","also","requiredproviders","coderworkspaceowner","coderprovisioner"]
hash: "9294bb3ae5fe38ff1418a728719d3b162a584b4308dafc91b2c22f16ae6f6d64"
mode: "agent-primary"
facts: [{"kind":"code","literal":"terraform {\n  required_providers {\n    coder = {\n      source  = \"coder/coder\"\n    }\n    docker = {\n      source  = \"kreuzwerker/docker\"\n    }\n  }\n}\n\nlocals {\n  username = data.coder_workspace_owner.me.name\n}\n\ndata \"coder_provisioner\" \"me\" {\n}\n\nprovider \"docker\" {\n}\n\nprovider \"coder\" {\n}\n\ndata \"coder_workspace\" \"me\" {\n}\n\ndata \"coder_workspace_owner\" \"me\" {\n}","chunkId":"tutorials/template-from-scratch#2-set-up-template-providers"},{"kind":"code","literal":"main.tf","chunkId":"tutorials/template-from-scratch#2-set-up-template-providers"},{"kind":"code","literal":"coder","chunkId":"tutorials/template-from-scratch#2-set-up-template-providers"},{"kind":"code","literal":"docker","chunkId":"tutorials/template-from-scratch#2-set-up-template-providers"},{"kind":"code","literal":"provider","chunkId":"tutorials/template-from-scratch#2-set-up-template-providers"},{"kind":"code","literal":"coder_workspace","chunkId":"tutorials/template-from-scratch#2-set-up-template-providers"},{"kind":"value","literal":"registry.terraform.io","chunkId":"tutorials/template-from-scratch#2-set-up-template-providers"}]
sources: [{"chunkId":"tutorials/template-from-scratch#2-set-up-template-providers","url":"/docs/tutorials/template-from-scratch#2-set-up-template-providers","anchor":"2-set-up-template-providers"}]
---

Set up the Terraform main file with the required coder and docker providers and the data sources for the provisioner, workspace, and workspace owner, which expose workspace state and details used in later steps to set environment variables and manage storage.
