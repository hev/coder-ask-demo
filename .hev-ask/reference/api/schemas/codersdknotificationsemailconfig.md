---
id: "reference/api/schemas#codersdknotificationsemailconfig"
title: "Schemas"
heading: "codersdk.NotificationsEmailConfig"
group: "Reference"
order: 1589
url: "/docs/reference/api/schemas#codersdknotificationsemailconfig"
anchor: "codersdknotificationsemailconfig"
terms: ["codersdk","notificationsemailconfig","configuration","block","notifications","email","settings","coder","public","auth","identity","string","password","file","username","force","true","hello","smarthost","cert","insecure","skip","verify","server","name","start","notificationsemailauthconfig","notificationsemailtlsconfig","passwordfile","forcetls","cafile","certfile","insecureskipverify","keyfile","servername","starttls","properties","type","required","restrictions"]
hash: "c19778d4fa43f33ed2878064d049796c1a813e451200c245d433da624b922f6c"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"auth\": {\n    \"identity\": \"string\",\n    \"password\": \"string\",\n    \"password_file\": \"string\",\n    \"username\": \"string\"\n  },\n  \"force_tls\": true,\n  \"from\": \"string\",\n  \"hello\": \"string\",\n  \"smarthost\": \"string\",\n  \"tls\": {\n    \"ca_file\": \"string\",\n    \"cert_file\": \"string\",\n    \"insecure_skip_verify\": true,\n    \"key_file\": \"string\",\n    \"server_name\": \"string\",\n    \"start_tls\": true\n  }\n}","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"},{"kind":"code","literal":"auth","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"},{"kind":"code","literal":"force_tls","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"},{"kind":"code","literal":"from","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"},{"kind":"code","literal":"hello","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"},{"kind":"code","literal":"smarthost","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"},{"kind":"code","literal":"tls","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"},{"kind":"value","literal":"codersdk.NotificationsEmailConfig","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"},{"kind":"value","literal":"codersdk.NotificationsEmailAuthConfig","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"},{"kind":"value","literal":"codersdk.NotificationsEmailTLSConfig","chunkId":"reference/api/schemas#codersdknotificationsemailconfig"}]
sources: [{"chunkId":"reference/api/schemas#codersdknotificationsemailconfig","url":"/docs/reference/api/schemas#codersdknotificationsemailconfig","anchor":"codersdknotificationsemailconfig"}]
---

Configuration block for notifications email settings in the Coder SDK / public API.
