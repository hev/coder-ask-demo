---
id: "admin/templates/extending-templates/process-priority#example"
title: "Improving Agent Resiliency"
heading: "Example"
group: "Administration"
order: 484
url: "/docs/admin/templates/extending-templates/process-priority#example"
anchor: "example"
terms: ["example","provides","kubernetes","template","snippet","enables","process","priority","management","workspace","container","setting","relevant","environment","variables","adding","linux","capability","needed","lower","nice","values","coder","proc","score","following","resource","kubernetesdeployment","other","configuration","spec","name","image","codercom","enterprise","base","ubuntu","coderagenttoken","value","coderagent"]
hash: "36826fc7af97670c29b90d703c687fda0bbd767752f2c944c547541754c61f6f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_PROC_OOM_SCORE=10","chunkId":"admin/templates/extending-templates/process-priority#example"},{"kind":"code","literal":"CODER_PROC_NICE_SCORE=1","chunkId":"admin/templates/extending-templates/process-priority#example"},{"kind":"code","literal":"CAP_SYS_NICE","chunkId":"admin/templates/extending-templates/process-priority#example"}]
sources: [{"chunkId":"admin/templates/extending-templates/process-priority#example","url":"/docs/admin/templates/extending-templates/process-priority#example","anchor":"example"}]
---

Provides a Kubernetes template snippet that enables process priority management on the workspace container by setting the relevant environment variables and adding the Linux capability needed to lower nice values.
