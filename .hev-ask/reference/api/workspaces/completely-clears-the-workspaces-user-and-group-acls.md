---
id: "reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls"
title: "Workspaces"
heading: "Completely clears the workspace's user and group ACLs"
group: "Reference"
order: 1998
url: "/docs/reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls"
anchor: "completely-clears-the-workspaces-user-and-group-acls"
terms: ["completely","clears","workspace","user","group","acls","removes","access","control","entries","leaving","only","owner","example","request","curl","delete","http","coder","server","8080","workspaces","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses"]
hash: "95d184cc834edae73eae2d0fda7f9621e5d3195ad851ec57e6ee7d32b0985bc8"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/workspaces/{workspace}/acl \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls"},{"kind":"code","literal":"DELETE /api/v2/workspaces/{workspace}/acl","chunkId":"reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls"}]
sources: [{"chunkId":"reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls","url":"/docs/reference/api/workspaces#completely-clears-the-workspaces-user-and-group-acls","anchor":"completely-clears-the-workspaces-user-and-group-acls"}]
---

Removes all user and group access-control entries from a workspace, leaving only the owner's access.
