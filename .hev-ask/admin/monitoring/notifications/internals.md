---
id: "admin/monitoring/notifications#internals"
title: "Notifications"
heading: "Internals"
group: "Administration"
order: 260
url: "/docs/admin/monitoring/notifications#internals"
anchor: "internals"
terms: ["internals","explains","notification","system","operates","across","single","multi","replica","deployments","postgres","database","queue","built","retry","mechanism","describes","message","state","machine","pending","through","leased","sent","temporary","permanent","failure","governed","configurable","fetch","intervals","maximum","send","attempts","messages","deleted","after","seven","days","coder"]
hash: "d950271200ed33c3ae2ea6975738f2aca21711d328a2dddcad3dff337b96b117"
mode: "agent-primary"
facts: [{"kind":"code","literal":"notification_messages","chunkId":"admin/monitoring/notifications#internals"},{"kind":"code","literal":"pending","chunkId":"admin/monitoring/notifications#internals"},{"kind":"code","literal":"leased","chunkId":"admin/monitoring/notifications#internals"},{"kind":"code","literal":"CODER_NOTIFICATIONS_FETCH_INTERVAL","chunkId":"admin/monitoring/notifications#internals"},{"kind":"code","literal":"sent","chunkId":"admin/monitoring/notifications#internals"},{"kind":"code","literal":"permanent_failure","chunkId":"admin/monitoring/notifications#internals"},{"kind":"code","literal":"temporary_failure","chunkId":"admin/monitoring/notifications#internals"},{"kind":"code","literal":"CODER_NOTIFICATIONS_MAX_SEND_ATTEMPTS","chunkId":"admin/monitoring/notifications#internals"},{"kind":"code","literal":"CODER_NOTIFICATIONS_RETRY_INTERVAL","chunkId":"admin/monitoring/notifications#internals"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/monitoring/notifications#internals"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/monitoring/notifications#internals"},{"kind":"value","literal":"notification-states.png","chunkId":"admin/monitoring/notifications#internals"},{"kind":"value","literal":"e.g","chunkId":"admin/monitoring/notifications#internals"}]
sources: [{"chunkId":"admin/monitoring/notifications#internals","url":"/docs/admin/monitoring/notifications#internals","anchor":"internals"}]
---

Explains the notification system's internals: it operates across single- or multi-replica deployments using the Postgres database as a queue, with a built-in retry mechanism. Describes the message state machine from pending through leased, sent, and temporary or permanent failure, governed by configurable fetch intervals, retry intervals, and maximum send attempts, with messages deleted after seven days.
