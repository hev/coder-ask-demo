---
id: "reference/api/notifications#update-notifications-settings"
title: "Notifications"
heading: "Update notifications settings"
group: "Reference"
order: 1348
url: "/docs/reference/api/notifications#update-notifications-settings"
anchor: "update-notifications-settings"
terms: ["update","notifications","settings","updates","notification","system","such","pausing","notifier","example","request","curl","http","coder","server","8080","content","type","application","json","accept","session","token","paused","true","body","section","codersdk","notificationssettings","tools","ietf","code","samples","apikey","parameter","notifierpaused","parameters","name","required","description"]
hash: "6d652073a18248ddf86779093c1622ab6910065648ae0da5aa76f3470b73d723"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/notifications/settings \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"code","literal":"{\n  \"notifier_paused\": true\n}","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"code","literal":"PUT /api/v2/notifications/settings","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"code","literal":"body","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"value","literal":"section-4","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"value","literal":"codersdk.NotificationsSettings","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"value","literal":"section-4.1","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/notifications#update-notifications-settings"},{"kind":"value","literal":"4.1","chunkId":"reference/api/notifications#update-notifications-settings"}]
sources: [{"chunkId":"reference/api/notifications#update-notifications-settings","url":"/docs/reference/api/notifications#update-notifications-settings","anchor":"update-notifications-settings"}]
---

Updates notification system settings, such as pausing the notifier.
