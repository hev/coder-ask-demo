---
id: "reference/api/notifications#watch-for-new-inbox-notifications"
title: "Notifications"
heading: "Watch for new inbox notifications"
group: "Reference"
order: 1351
url: "/docs/reference/api/notifications#watch-for-new-inbox-notifications"
anchor: "watch-for-new-inbox-notifications"
terms: ["watch","inbox","notifications","streams","user","arrive","filtering","output","format","option","example","request","curl","http","coder","server","8080","accept","application","json","session","token","targets","templates","read","status","markdown","plaintext","section","tools","ietf","codersdk","getinboxnotificationresponse","code","samples","apikey","parameters","name","type","required"]
hash: "7ac2c16905bd7f789ef64588d8c6d2637bc4149eb458331ba7f0172ce74c6fa0"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/notifications/inbox/watch \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"code","literal":"GET /api/v2/notifications/inbox/watch","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"code","literal":"targets","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"code","literal":"templates","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"code","literal":"read_status","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"code","literal":"format","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"code","literal":"markdown","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"code","literal":"plaintext","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"value","literal":"section-6","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"value","literal":"codersdk.GetInboxNotificationResponse","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/notifications#watch-for-new-inbox-notifications"}]
sources: [{"chunkId":"reference/api/notifications#watch-for-new-inbox-notifications","url":"/docs/reference/api/notifications#watch-for-new-inbox-notifications","anchor":"watch-for-new-inbox-notifications"}]
---

Streams new inbox notifications for a user as they arrive, with filtering and an output format option.
