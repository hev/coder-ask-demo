---
id: "tutorials/best-practices/speed-up-templates#monitoring"
title: "Speed up your workspaces"
heading: "Monitoring"
group: "Tutorials"
order: 2597
url: "/docs/tutorials/best-practices/speed-up-templates#monitoring"
anchor: "monitoring"
terms: ["monitoring","describes","ways","monitor","diagnose","slow","builds","read","coder","logs","stream","external","tools","inspect","workspace","build","timeline","observability","helm","chart","ready","made","dashboards","enable","prometheus","metrics","measure","provisioning","startup","script","durations","curl","https","example","workspacebuilds","workspacebuild","timings","accept","application","json"]
hash: "499ead19f819bf9a1c06defebdd5b0f49c16128fff403f4c5766e5f5b54f8f0b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -X GET https://coder.example.com/api/v2/workspacebuilds/{workspacebuild}/timings \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"tutorials/best-practices/speed-up-templates#monitoring"},{"kind":"code","literal":"coderd_provisionerd_job_timings_seconds","chunkId":"tutorials/best-practices/speed-up-templates#monitoring"},{"kind":"code","literal":"coderd_agentstats_startup_script_seconds","chunkId":"tutorials/best-practices/speed-up-templates#monitoring"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"tutorials/best-practices/speed-up-templates#monitoring"},{"kind":"value","literal":"v2.34.3","chunkId":"tutorials/best-practices/speed-up-templates#monitoring"},{"kind":"value","literal":"build-timeline.png","chunkId":"tutorials/best-practices/speed-up-templates#monitoring"},{"kind":"value","literal":"github.com","chunkId":"tutorials/best-practices/speed-up-templates#monitoring"}]
sources: [{"chunkId":"tutorials/best-practices/speed-up-templates#monitoring","url":"/docs/tutorials/best-practices/speed-up-templates#monitoring","anchor":"monitoring"}]
---

Describes ways to monitor and diagnose slow builds: read Coder logs or stream them to external tools, inspect the per-workspace build timeline in the UI or via the API, use the Observability Helm chart for ready-made dashboards, and enable Prometheus metrics that measure provisioning and startup-script durations.
