---
id: "admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks"
title: "Slack Notifications"
heading: "Build a Webserver to Receive Webhooks"
group: "Administration"
order: 267
url: "/docs/admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks"
anchor: "build-a-webserver-to-receive-webhooks"
terms: ["build","webserver","receive","webhooks","walks","through","building","slack","bolt","receives","coder","notification","validates","payload","looks","recipient","email","posts","formatted","message","title","body","action","buttons","covers","initializing","project","installing","library","example","structure","setting","environment","variables","starting","server","init","install","export","token"]
hash: "e78ad1926d726bec2f60835fbfa52b2f3c52260e7ca34ede02ef5b355080fb9a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"npm init -y","chunkId":"admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks"},{"kind":"code","literal":"npm install @slack/bolt","chunkId":"admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks"},{"kind":"code","literal":"export SLACK_BOT_TOKEN=xoxb-...\n   export SLACK_SIGNING_SECRET=0da4b...","chunkId":"admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks"},{"kind":"code","literal":"node app.js","chunkId":"admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks"},{"kind":"code","literal":"app.js","chunkId":"admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks"},{"kind":"value","literal":"github.com","chunkId":"admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks"}]
sources: [{"chunkId":"admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks","url":"/docs/admin/monitoring/notifications/slack#build-a-webserver-to-receive-webhooks","anchor":"build-a-webserver-to-receive-webhooks"}]
---

Walks through building a Slack Bolt webserver that receives Coder's notification webhooks, validates the payload, looks up the recipient by email, and posts a formatted Slack message with title, body, and action buttons. Covers initializing the project, installing the Bolt library, the example app structure, setting environment variables, and starting the server.
