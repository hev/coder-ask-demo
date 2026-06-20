---
id: "reference/api/general#get-deployment-config"
title: "General"
heading: "Get deployment config"
group: "Reference"
order: 1304
url: "/docs/reference/api/general#get-deployment-config"
anchor: "get-deployment-config"
terms: ["deployment","config","returns","full","configuration","along","corresponding","option","definitions","describing","setting","flag","source","example","request","curl","http","coder","server","8080","accept","application","json","session","token","section","tools","ietf","codersdk","deploymentconfig","code","samples","apikey","responses","response","accessurl","forcequery","true","fragment","string"]
hash: "bed52f52e25320ad402e4ce6d46c896b48f5f40d34641bfb468b57eac48b61fe"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/deployment/config \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/general#get-deployment-config"},{"kind":"code","literal":"GET /api/v2/deployment/config","chunkId":"reference/api/general#get-deployment-config"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#get-deployment-config"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#get-deployment-config"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#get-deployment-config"},{"kind":"value","literal":"codersdk.DeploymentConfig","chunkId":"reference/api/general#get-deployment-config"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#get-deployment-config"}]
sources: [{"chunkId":"reference/api/general#get-deployment-config","url":"/docs/reference/api/general#get-deployment-config","anchor":"get-deployment-config"}]
---

Returns the full deployment configuration along with the corresponding option definitions describing each setting's flag, env var, and source.
