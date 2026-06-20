---
id: "admin/templates/extending-templates/process-logging#usage-considerations"
title: "Process Logging"
heading: "Usage considerations"
group: "Administration"
order: 480
url: "/docs/admin/templates/extending-templates/process-logging#usage-considerations"
anchor: "usage-considerations"
terms: ["usage","considerations","notes","sidecar","privileged","container","need","security","review","though","does","grant","workspace","extra","privileges","logs","include","nested","processes","without","distinguishing","high","process","activity","produce","large","volumes","added","cloud","storage","costs","exectrace","envbox","make","attached","organization","policies","before","enabling","feature"]
hash: "bebc91af1ddc235f9c98ffbf373d6b8cad6161ed25679988e9f51a584b33d27d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"exectrace","chunkId":"admin/templates/extending-templates/process-logging#usage-considerations"},{"kind":"code","literal":"envbox","chunkId":"admin/templates/extending-templates/process-logging#usage-considerations"},{"kind":"code","literal":"make","chunkId":"admin/templates/extending-templates/process-logging#usage-considerations"},{"kind":"value","literal":"e.g","chunkId":"admin/templates/extending-templates/process-logging#usage-considerations"}]
sources: [{"chunkId":"admin/templates/extending-templates/process-logging#usage-considerations","url":"/docs/admin/templates/extending-templates/process-logging#usage-considerations","anchor":"usage-considerations"}]
---

Notes considerations: the sidecar is a privileged container that may need security review (though it does not grant the workspace extra privileges), logs include nested-container processes without distinguishing them from workspace processes, and high process activity can produce large log volumes and added cloud storage costs.
