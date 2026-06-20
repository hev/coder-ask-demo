---
id: "reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"
title: "WorkspaceProxies"
heading: "Get site-wide regions for workspace connections"
group: "Reference"
order: 1996
url: "/docs/reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"
anchor: "get-site-wide-regions-for-workspace-connections"
terms: ["site","wide","regions","workspace","connections","returns","proxies","available","routing","example","request","curl","http","coder","server","8080","accept","application","json","session","token","display","name","string","healthy","true","icon","497f6eca","6276","4993","bfeb","53cbbbba6f08","path","wildcard","hostname","section","tools","ietf","codersdk","regionsresponse"]
hash: "1837f6234220a608b0bf862f93df90049734e84ea5adeddda396db66a2c23051"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/regions \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"},{"kind":"code","literal":"{\n  \"regions\": [\n    {\n      \"display_name\": \"string\",\n      \"healthy\": true,\n      \"icon_url\": \"string\",\n      \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n      \"name\": \"string\",\n      \"path_app_url\": \"string\",\n      \"wildcard_hostname\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"},{"kind":"code","literal":"GET /api/v2/regions","chunkId":"reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"},{"kind":"value","literal":"codersdk.RegionsResponse-","chunkId":"reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections"}]
sources: [{"chunkId":"reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections","url":"/docs/reference/api/workspaceproxies#get-site-wide-regions-for-workspace-connections","anchor":"get-site-wide-regions-for-workspace-connections"}]
---

Returns the site-wide regions (workspace proxies) available for routing workspace connections.
