---
id: "reference/api/enterprise#update-notification-template-dispatch-method"
title: "Enterprise"
heading: "Update notification template dispatch method"
group: "Reference"
order: 1284
url: "/docs/reference/api/enterprise#update-notification-template-dispatch-method"
anchor: "update-notification-template-dispatch-method"
terms: ["update","notification","template","dispatch","method","sets","such","email","webhook","specific","example","request","curl","http","coder","server","8080","notifications","templates","session","token","section","tools","ietf","code","samples","notificationtemplate","apikey","parameters","name","type","required","description","path","string","true","uuid","responses","status","meaning"]
hash: "2e6cab5bf52bb4864b37d69482c09f807f6c4a7b7325ee9f0a4e4b630a996aa7"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/notifications/templates/{notification_template}/method \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"},{"kind":"code","literal":"PUT /api/v2/notifications/templates/{notification_template}/method","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"},{"kind":"code","literal":"notification_template","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"},{"kind":"value","literal":"section-4","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"},{"kind":"value","literal":"section-4.1","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"},{"kind":"value","literal":"4.1","chunkId":"reference/api/enterprise#update-notification-template-dispatch-method"}]
sources: [{"chunkId":"reference/api/enterprise#update-notification-template-dispatch-method","url":"/docs/reference/api/enterprise#update-notification-template-dispatch-method","anchor":"update-notification-template-dispatch-method"}]
---

Sets the dispatch method (such as email or webhook) for a specific notification template.
