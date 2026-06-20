---
id: "admin/monitoring/notifications#configuration"
title: "Notifications"
heading: "Configuration"
group: "Administration"
order: 255
url: "/docs/admin/monitoring/notifications#configuration"
anchor: "configuration"
terms: ["configuration","describes","modifying","notification","delivery","behavior","through","deployment","settings","server","flags","covering","dispatch","timeout","method","maximum","send","attempts","inbox","toggle","also","notes","enable","memory","disk","notifications","following","resource","monitoring","guide","https","coder","example","duration","string","enabled","bool","modify","required","type"]
hash: "bff746af55e1909c09719f8beec9a5d1619573e419ffefb8064d6af4ed02db75"
mode: "agent-primary"
facts: [{"kind":"code","literal":"https://coder.example.com/settings/notifications","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"--notifications-dispatch-timeout","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"CODER_NOTIFICATIONS_DISPATCH_TIMEOUT","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"duration","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"--notifications-method","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"CODER_NOTIFICATIONS_METHOD","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"string","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"--notifications-max-send-attempts","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"CODER_NOTIFICATIONS_MAX_SEND_ATTEMPTS","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"int","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"--notifications-inbox-enabled","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"CODER_NOTIFICATIONS_INBOX_ENABLED","chunkId":"admin/monitoring/notifications#configuration"},{"kind":"code","literal":"bool","chunkId":"admin/monitoring/notifications#configuration"}]
sources: [{"chunkId":"admin/monitoring/notifications#configuration","url":"/docs/admin/monitoring/notifications#configuration","anchor":"configuration"}]
---

Describes modifying notification delivery behavior through the deployment's settings or server flags, covering dispatch timeout, delivery method, maximum send attempts, and the inbox toggle. Also notes you can enable out-of-memory and out-of-disk notifications by following the resource monitoring guide.
