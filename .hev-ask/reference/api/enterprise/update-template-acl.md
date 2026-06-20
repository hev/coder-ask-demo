---
id: "reference/api/enterprise#update-template-acl"
title: "Enterprise"
heading: "Update template ACL"
group: "Reference"
order: 1293
url: "/docs/reference/api/enterprise#update-template-acl"
anchor: "update-template-acl"
terms: ["update","template","updates","granting","revoking","admin","permissions","specified","users","groups","example","request","curl","patch","http","coder","server","8080","templates","content","type","application","json","accept","session","token","group","perms","8bd26b20","f3e8","48be","a903","46bb920cf671","user","4df59e74","c027","470b","ab4d","cbba8963a5e9","detail"]
hash: "9ba7030cd33dcb8ee77c464a4a799a0cdaf94c788889e990026fedcec341b288"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/templates/{template}/acl \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"code","literal":"{\n  \"group_perms\": {\n    \"8bd26b20-f3e8-48be-a903-46bb920cf671\": \"use\",\n    \"\u003cgroup_id\u003e\": \"admin\"\n  },\n  \"user_perms\": {\n    \"4df59e74-c027-470b-ab4d-cbba8963a5e9\": \"use\",\n    \"\u003cuser_id\u003e\": \"admin\"\n  }\n}","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"code","literal":"PATCH /api/v2/templates/{template}/acl","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"code","literal":"template","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"value","literal":"codersdk.UpdateTemplateACL","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/enterprise#update-template-acl"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-template-acl"}]
sources: [{"chunkId":"reference/api/enterprise#update-template-acl","url":"/docs/reference/api/enterprise#update-template-acl","anchor":"update-template-acl"}]
---

Updates a template's ACL by granting or revoking use/admin permissions for specified users and groups.
