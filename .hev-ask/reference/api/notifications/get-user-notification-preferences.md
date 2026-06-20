---
id: "reference/api/notifications#get-user-notification-preferences"
title: "Notifications"
heading: "Get user notification preferences"
group: "Reference"
order: 1343
url: "/docs/reference/api/notifications#get-user-notification-preferences"
anchor: "get-user-notification-preferences"
terms: ["user","notification","preferences","returns","template","indicating","disabled","example","request","curl","http","coder","server","8080","users","notifications","accept","application","json","session","token","true","497f6eca","6276","4993","bfeb","53cbbbba6f08","updated","2019","24t14","array","item","section","tools","ietf","codersdk","notificationpreference","code","samples","apikey"]
hash: "dc99f063a67abe3ae2dee60fb6aa39a7dddaf265ea8271924dba11291446e0cd"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/notifications/preferences \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"code","literal":"[\n  {\n    \"disabled\": true,\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"updated_at\": \"2019-08-24T14:15:22Z\"\n  }\n]","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"code","literal":"GET /api/v2/users/{user}/notifications/preferences","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"code","literal":"user","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"code","literal":"» disabled","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"code","literal":"» id","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"code","literal":"» updated_at","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"value","literal":"section-6","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"value","literal":"codersdk.NotificationPreference","chunkId":"reference/api/notifications#get-user-notification-preferences"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/notifications#get-user-notification-preferences"}]
sources: [{"chunkId":"reference/api/notifications#get-user-notification-preferences","url":"/docs/reference/api/notifications#get-user-notification-preferences","anchor":"get-user-notification-preferences"}]
---

Returns a user's per-template notification preferences, indicating which are disabled.
