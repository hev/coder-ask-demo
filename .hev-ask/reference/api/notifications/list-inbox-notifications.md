---
id: "reference/api/notifications#list-inbox-notifications"
title: "Notifications"
heading: "List inbox notifications"
group: "Reference"
order: 1344
url: "/docs/reference/api/notifications#list-inbox-notifications"
anchor: "list-inbox-notifications"
terms: ["list","inbox","notifications","returns","user","filtered","targets","templates","read","status","unread","count","cursor","based","paging","example","request","curl","http","coder","server","8080","accept","application","json","session","token","starting","before","section","tools","ietf","codersdk","listinboxnotificationsresponse","code","samples","apikey","parameters","name","type"]
hash: "75ccfe2d243a869257a046ea542dc0e13fc084a61af0cf75717b81bdf948afd4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/notifications/inbox \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"code","literal":"GET /api/v2/notifications/inbox","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"code","literal":"targets","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"code","literal":"templates","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"code","literal":"read_status","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"code","literal":"starting_before","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"value","literal":"section-6","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"value","literal":"codersdk.ListInboxNotificationsResponse","chunkId":"reference/api/notifications#list-inbox-notifications"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/notifications#list-inbox-notifications"}]
sources: [{"chunkId":"reference/api/notifications#list-inbox-notifications","url":"/docs/reference/api/notifications#list-inbox-notifications","anchor":"list-inbox-notifications"}]
---

Returns a user's inbox notifications filtered by targets, templates, and read status, with an unread count and cursor-based paging.
