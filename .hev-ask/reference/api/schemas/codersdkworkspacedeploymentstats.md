---
id: "reference/api/schemas#codersdkworkspacedeploymentstats"
title: "Schemas"
heading: "codersdk.WorkspaceDeploymentStats"
group: "Reference"
order: 1835
url: "/docs/reference/api/schemas#codersdkworkspacedeploymentstats"
anchor: "codersdkworkspacedeploymentstats"
terms: ["codersdk","workspacedeploymentstats","statistics","object","aggregating","workspace","deployment","metrics","coder","public","building","connection","latency","failed","pending","running","bytes","stopped","workspaceconnectionlatencyms","connectionlatencyms","rxbytes","txbytes","properties","name","type","required","restrictions","description","integer","false"]
hash: "ccba29362998e3e0861e5fc11412ad611949a4a1d233615bc63f82e68f61a9b6"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"building\": 0,\n  \"connection_latency_ms\": {\n    \"p50\": 0,\n    \"p95\": 0\n  },\n  \"failed\": 0,\n  \"pending\": 0,\n  \"running\": 0,\n  \"rx_bytes\": 0,\n  \"stopped\": 0,\n  \"tx_bytes\": 0\n}","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"code","literal":"building","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"code","literal":"connection_latency_ms","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"code","literal":"failed","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"code","literal":"pending","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"code","literal":"running","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"code","literal":"rx_bytes","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"code","literal":"stopped","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"code","literal":"tx_bytes","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"value","literal":"codersdk.WorkspaceDeploymentStats","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"},{"kind":"value","literal":"codersdk.WorkspaceConnectionLatencyMS","chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats"}]
sources: [{"chunkId":"reference/api/schemas#codersdkworkspacedeploymentstats","url":"/docs/reference/api/schemas#codersdkworkspacedeploymentstats","anchor":"codersdkworkspacedeploymentstats"}]
---

Statistics object aggregating workspace deployment metrics in the Coder SDK / public API.
