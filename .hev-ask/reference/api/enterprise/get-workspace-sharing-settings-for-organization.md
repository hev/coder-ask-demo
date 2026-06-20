---
id: "reference/api/enterprise#get-workspace-sharing-settings-for-organization"
title: "Enterprise"
heading: "Get workspace sharing settings for organization"
group: "Reference"
order: 1260
url: "/docs/reference/api/enterprise#get-workspace-sharing-settings-for-organization"
anchor: "get-workspace-sharing-settings-for-organization"
terms: ["workspace","sharing","settings","organization","returns","indicating","workspaces","shared","whether","disabled","locally","globally","example","request","curl","http","coder","server","8080","organizations","accept","application","json","session","token","shareable","owners","none","true","section","tools","ietf","codersdk","workspacesharingsettings","code","samples","apikey","parameters","name","type"]
hash: "676442eba734c04643ab3e539534278415eb05390a4c3ee6493ebb07d81c357a"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/settings/workspace-sharing \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization"},{"kind":"code","literal":"{\n  \"shareable_workspace_owners\": \"none\",\n  \"sharing_disabled\": true,\n  \"sharing_globally_disabled\": true\n}","chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/settings/workspace-sharing","chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization"},{"kind":"value","literal":"codersdk.WorkspaceSharingSettings","chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization"}]
sources: [{"chunkId":"reference/api/enterprise#get-workspace-sharing-settings-for-organization","url":"/docs/reference/api/enterprise#get-workspace-sharing-settings-for-organization","anchor":"get-workspace-sharing-settings-for-organization"}]
---

Returns an organization's workspace sharing settings, indicating who workspaces may be shared with and whether sharing is disabled locally or globally.
