---
id: "admin/templates/startup-coordination/troubleshooting#test-sync-availability"
title: "Troubleshooting"
heading: "Test Sync Availability"
group: "Administration"
order: 566
url: "/docs/admin/templates/startup-coordination/troubleshooting#test-sync-availability"
anchor: "test-sync-availability"
terms: ["test","sync","availability","explains","testing","whether","working","workspace","terminal","ping","command","expecting","success","message","showing","representative","socket","permission","error","otherwise","coder","connect","agent","dial","unix","sock","denied","expect","output","similar","below"]
hash: "b66b20d59684c066304700c45b0d3474b1b5f6a42589d7d9b3802e0f64035c6f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder exp sync ping","chunkId":"admin/templates/startup-coordination/troubleshooting#test-sync-availability"},{"kind":"code","literal":"error: connect to agent socket: connect to socket: dial unix /tmp/coder-agent.sock: connect: permission denied","chunkId":"admin/templates/startup-coordination/troubleshooting#test-sync-availability"},{"kind":"code","literal":"Success","chunkId":"admin/templates/startup-coordination/troubleshooting#test-sync-availability"}]
sources: [{"chunkId":"admin/templates/startup-coordination/troubleshooting#test-sync-availability","url":"/docs/admin/templates/startup-coordination/troubleshooting#test-sync-availability","anchor":"test-sync-availability"}]
---

Explains testing whether sync is working from a workspace terminal with the sync ping command, expecting a success message and showing a representative socket-permission error otherwise.
