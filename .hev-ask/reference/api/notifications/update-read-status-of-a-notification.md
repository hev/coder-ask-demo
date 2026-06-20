---
id: "reference/api/notifications#update-read-status-of-a-notification"
title: "Notifications"
heading: "Update read status of a notification"
group: "Reference"
order: 1349
url: "/docs/reference/api/notifications#update-read-status-of-a-notification"
anchor: "update-read-status-of-a-notification"
terms: ["update","read","status","notification","updates","single","inbox","example","request","curl","http","coder","server","8080","notifications","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","parameters","name","type","required","description","path","true"]
hash: "d40a3739a19575b990bedf093372ec71ab76c4a5575ebc2c0d71a8dc5382f89e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/notifications/inbox/{id}/read-status \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/notifications#update-read-status-of-a-notification"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/notifications#update-read-status-of-a-notification"},{"kind":"code","literal":"PUT /api/v2/notifications/inbox/{id}/read-status","chunkId":"reference/api/notifications#update-read-status-of-a-notification"},{"kind":"code","literal":"id","chunkId":"reference/api/notifications#update-read-status-of-a-notification"},{"kind":"value","literal":"section-6","chunkId":"reference/api/notifications#update-read-status-of-a-notification"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/notifications#update-read-status-of-a-notification"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/notifications#update-read-status-of-a-notification"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/notifications#update-read-status-of-a-notification"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/notifications#update-read-status-of-a-notification"}]
sources: [{"chunkId":"reference/api/notifications#update-read-status-of-a-notification","url":"/docs/reference/api/notifications#update-read-status-of-a-notification","anchor":"update-read-status-of-a-notification"}]
---

Updates the read status of a single inbox notification by ID.
