---
id: "admin/templates/extending-templates/process-logging#viewing-workspace-process-logs"
title: "Process Logging"
heading: "Viewing workspace process logs"
group: "Administration"
order: 481
url: "/docs/admin/templates/extending-templates/process-logging#viewing-workspace-process-logs"
anchor: "viewing-workspace-process-logs"
terms: ["viewing","workspace","process","logs","shows","view","kubectl","exectrace","container","describes","json","format","user","labels","command","details","explains","sending","cloudwatch","querying","insights","name","fields","timestamp","processed","cmdline","sort","filter","kubernetes","username","code","docs","amazon","html","specific","print","look","something","like","2022"]
hash: "f72686b40d9441f99f04b607b379dc1d77949961fd81a7552007245a20b2d87b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl logs pod-name --container exectrace","chunkId":"admin/templates/extending-templates/process-logging#viewing-workspace-process-logs"},{"kind":"code","literal":"fields @timestamp, log_processed.fields.cmdline\n| sort @timestamp asc\n| filter kubernetes.container_name=\"exectrace\"\n| filter log_processed.fields.labels.username=\"zac\"\n| filter log_processed.fields.labels.workspace_name=\"code\"","chunkId":"admin/templates/extending-templates/process-logging#viewing-workspace-process-logs"},{"kind":"code","literal":"kubectl","chunkId":"admin/templates/extending-templates/process-logging#viewing-workspace-process-logs"},{"kind":"value","literal":"docs.aws.amazon.com","chunkId":"admin/templates/extending-templates/process-logging#viewing-workspace-process-logs"},{"kind":"value","literal":"Container-Insights-EKS-logs.html","chunkId":"admin/templates/extending-templates/process-logging#viewing-workspace-process-logs"}]
sources: [{"chunkId":"admin/templates/extending-templates/process-logging#viewing-workspace-process-logs","url":"/docs/admin/templates/extending-templates/process-logging#viewing-workspace-process-logs","anchor":"viewing-workspace-process-logs"}]
---

Shows how to view process logs via kubectl on the exectrace container, describes the JSON log format with user and workspace labels and command details, and explains viewing logs in AWS EKS by sending them to CloudWatch and querying with Log Insights.
