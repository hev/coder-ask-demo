---
id: "admin/templates/extending-templates/process-logging#how-this-works"
title: "Process Logging"
heading: "How this works"
group: "Administration"
order: 478
url: "/docs/admin/templates/extending-templates/process-logging#how-this-works"
anchor: "how-this-works"
terms: ["works","explains","process","logging","uses","ebpf","overhead","kernel","filtering","exec","system","calls","workspace","container","open","source","core","exectrace","repo","enterprise","component","launches","program","github","coder","chose","minimal","performance","impact","perform","originating","feature","also","found","directory","responsible","starting","correct","options","specific"]
hash: "678d2461e503c4463b7bb51b6d16c7c995bc0abf41471b50a93b326187d2af9d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"enterprise/","chunkId":"admin/templates/extending-templates/process-logging#how-this-works"},{"kind":"value","literal":"ebpf.io","chunkId":"admin/templates/extending-templates/process-logging#how-this-works"},{"kind":"value","literal":"github.com","chunkId":"admin/templates/extending-templates/process-logging#how-this-works"}]
sources: [{"chunkId":"admin/templates/extending-templates/process-logging#how-this-works","url":"/docs/admin/templates/extending-templates/process-logging#how-this-works","anchor":"how-this-works"}]
---

Explains that process logging uses eBPF for low-overhead in-kernel logging and filtering of exec system calls from the workspace container, with the open-source core in the exectrace repo and an enterprise component that launches the eBPF program with per-workspace filtering.
