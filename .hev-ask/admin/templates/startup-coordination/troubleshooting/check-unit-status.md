---
id: "admin/templates/startup-coordination/troubleshooting#check-unit-status"
title: "Troubleshooting"
heading: "Check Unit Status"
group: "Administration"
order: 564
url: "/docs/admin/templates/startup-coordination/troubleshooting#check-unit-status"
anchor: "check-unit-status"
terms: ["check","unit","status","explains","checking","sync","command","showing","example","output","known","completed","versus","unregistered","coder","clone","ready","true","doesnotexist","registered","dependencies","found","specific","exists","similar","below","agent"]
hash: "4d50f9296a5df082549e594de545bf4fcfbca1660004c2349041e70bdc61ded1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder exp sync status git-clone","chunkId":"admin/templates/startup-coordination/troubleshooting#check-unit-status"},{"kind":"code","literal":"# coder exp sync status git-clone\nUnit: git-clone\nStatus: completed\nReady: true","chunkId":"admin/templates/startup-coordination/troubleshooting#check-unit-status"},{"kind":"code","literal":"# coder exp sync status doesnotexist\nUnit: doesnotexist\nStatus: not registered\nReady: true\n\nDependencies:\nNo dependencies found","chunkId":"admin/templates/startup-coordination/troubleshooting#check-unit-status"},{"kind":"code","literal":"coder exp sync status","chunkId":"admin/templates/startup-coordination/troubleshooting#check-unit-status"}]
sources: [{"chunkId":"admin/templates/startup-coordination/troubleshooting#check-unit-status","url":"/docs/admin/templates/startup-coordination/troubleshooting#check-unit-status","anchor":"check-unit-status"}]
---

Explains checking a unit's status with the sync status command, showing example output for a known completed unit versus an unregistered one.
