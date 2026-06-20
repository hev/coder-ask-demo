---
id: "reference/api/notifications#get-notifications-settings"
title: "Notifications"
heading: "Get notifications settings"
group: "Reference"
order: 1341
url: "/docs/reference/api/notifications#get-notifications-settings"
anchor: "get-notifications-settings"
terms: ["notifications","settings","returns","notification","system","notably","whether","notifier","paused","example","request","curl","http","coder","server","8080","accept","application","json","session","token","true","section","tools","ietf","codersdk","notificationssettings","code","samples","apikey","responses","response","notifierpaused","status","meaning","description","schema","perform","operation","must"]
hash: "14cae88a87a8c10856d456d7d03bb98969fa1d75c0b31a589db311df9bc9472d"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/notifications/settings \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/notifications#get-notifications-settings"},{"kind":"code","literal":"{\n  \"notifier_paused\": true\n}","chunkId":"reference/api/notifications#get-notifications-settings"},{"kind":"code","literal":"GET /api/v2/notifications/settings","chunkId":"reference/api/notifications#get-notifications-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/notifications#get-notifications-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/notifications#get-notifications-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/notifications#get-notifications-settings"},{"kind":"value","literal":"codersdk.NotificationsSettings","chunkId":"reference/api/notifications#get-notifications-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/notifications#get-notifications-settings"}]
sources: [{"chunkId":"reference/api/notifications#get-notifications-settings","url":"/docs/reference/api/notifications#get-notifications-settings","anchor":"get-notifications-settings"}]
---

Returns notification system settings, notably whether the notifier is paused.
