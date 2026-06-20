---
id: "reference/api/notifications#get-notification-dispatch-methods"
title: "Notifications"
heading: "Get notification dispatch methods"
group: "Reference"
order: 1340
url: "/docs/reference/api/notifications#get-notification-dispatch-methods"
anchor: "get-notification-dispatch-methods"
terms: ["notification","dispatch","methods","returns","available","configured","default","example","request","curl","http","coder","server","8080","notifications","accept","application","json","session","token","string","array","item","section","tools","ietf","codersdk","notificationmethodsresponse","code","samples","apikey","responses","response","status","meaning","description","schema","name","type","required"]
hash: "5436b93c9835f3dabacc04e2f831518f06fc0b41a1aadee8a6efc680f9278e0a"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/notifications/dispatch-methods \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"code","literal":"[\n  {\n    \"available\": [\n      \"string\"\n    ],\n    \"default\": \"string\"\n  }\n]","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"code","literal":"GET /api/v2/notifications/dispatch-methods","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"code","literal":"» available","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"code","literal":"» default","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"value","literal":"section-6","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"value","literal":"codersdk.NotificationMethodsResponse","chunkId":"reference/api/notifications#get-notification-dispatch-methods"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/notifications#get-notification-dispatch-methods"}]
sources: [{"chunkId":"reference/api/notifications#get-notification-dispatch-methods","url":"/docs/reference/api/notifications#get-notification-dispatch-methods","anchor":"get-notification-dispatch-methods"}]
---

Returns the available notification dispatch methods and the configured default.
