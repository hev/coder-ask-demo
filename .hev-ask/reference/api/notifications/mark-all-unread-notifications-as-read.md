---
id: "reference/api/notifications#mark-all-unread-notifications-as-read"
title: "Notifications"
heading: "Mark all unread notifications as read"
group: "Reference"
order: 1345
url: "/docs/reference/api/notifications#mark-all-unread-notifications-as-read"
anchor: "mark-all-unread-notifications-as-read"
terms: ["mark","unread","notifications","read","marks","user","inbox","example","request","curl","http","coder","server","8080","session","token","section","tools","ietf","code","samples","apikey","responses","status","meaning","description","schema","content","perform","operation","must","authenticated","learn","more"]
hash: "c506a125bae13dfbe710d03399bc02a6c5695efa73351aae81678aef0ebb69e0"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/notifications/inbox/mark-all-as-read \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/notifications#mark-all-unread-notifications-as-read"},{"kind":"code","literal":"PUT /api/v2/notifications/inbox/mark-all-as-read","chunkId":"reference/api/notifications#mark-all-unread-notifications-as-read"},{"kind":"value","literal":"section-6","chunkId":"reference/api/notifications#mark-all-unread-notifications-as-read"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/notifications#mark-all-unread-notifications-as-read"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/notifications#mark-all-unread-notifications-as-read"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/notifications#mark-all-unread-notifications-as-read"}]
sources: [{"chunkId":"reference/api/notifications#mark-all-unread-notifications-as-read","url":"/docs/reference/api/notifications#mark-all-unread-notifications-as-read","anchor":"mark-all-unread-notifications-as-read"}]
---

Marks all of the user's unread inbox notifications as read.
