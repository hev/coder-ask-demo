---
id: "tutorials/persistent-shared-workspaces#troubleshooting"
title: "Persistent Shared Workspaces"
heading: "Troubleshooting"
group: "Tutorials"
order: 2661
url: "/docs/tutorials/persistent-shared-workspaces#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","troubleshoots","common","shared","workspace","issues","apps","means","need","wildcard","access","subdomain","removed","user","retaining","needs","restart","stale","group","membership","stems","sync","running","only","login","filter","investigate","true","coder","userauth","groups","returned","sees","path","based","routing","block","owners","default","configure"]
hash: "668e109be3945bbb139c357e60ea8037e0e931c380789baedec10fb627df5613"
mode: "agent-primary"
facts: [{"kind":"code","literal":"subdomain = true","chunkId":"tutorials/persistent-shared-workspaces#troubleshooting"},{"kind":"code","literal":"coder restart \u003cworkspace\u003e","chunkId":"tutorials/persistent-shared-workspaces#troubleshooting"},{"kind":"code","literal":"CODER_LOG_FILTER=\".*userauth.*|.*groups returned.*\"","chunkId":"tutorials/persistent-shared-workspaces#troubleshooting"}]
sources: [{"chunkId":"tutorials/persistent-shared-workspaces#troubleshooting","url":"/docs/tutorials/persistent-shared-workspaces#troubleshooting","anchor":"troubleshooting"}]
---

Troubleshoots common shared-workspace issues: a 404 on apps means you need a wildcard access URL and subdomain apps; a removed user retaining access means the workspace needs a restart; and stale group membership stems from group sync running only at login, with a log filter to investigate.
