---
id: "reference/api/general#ssh-config"
title: "General"
heading: "SSH Config"
group: "Reference"
order: 1310
url: "/docs/reference/api/general#ssh-config"
anchor: "ssh-config"
terms: ["config","returns","deployment","configuration","including","hostname","prefix","suffix","additional","options","example","request","curl","http","coder","server","8080","accept","application","json","session","token","string","property1","property2","section","tools","ietf","codersdk","sshconfigresponse","code","samples","apikey","responses","response","hostnameprefix","hostnamesuffix","sshconfigoptions","status","meaning"]
hash: "18bf2ae4c5c5d149e763b9f957dada4f37df724e8062653ae7b2dae470d2c1a3"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/deployment/ssh \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/general#ssh-config"},{"kind":"code","literal":"{\n  \"hostname_prefix\": \"string\",\n  \"hostname_suffix\": \"string\",\n  \"ssh_config_options\": {\n    \"property1\": \"string\",\n    \"property2\": \"string\"\n  }\n}","chunkId":"reference/api/general#ssh-config"},{"kind":"code","literal":"GET /api/v2/deployment/ssh","chunkId":"reference/api/general#ssh-config"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#ssh-config"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#ssh-config"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#ssh-config"},{"kind":"value","literal":"codersdk.SSHConfigResponse","chunkId":"reference/api/general#ssh-config"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#ssh-config"}]
sources: [{"chunkId":"reference/api/general#ssh-config","url":"/docs/reference/api/general#ssh-config","anchor":"ssh-config"}]
---

Returns the deployment's SSH configuration, including hostname prefix/suffix and additional SSH config options.
