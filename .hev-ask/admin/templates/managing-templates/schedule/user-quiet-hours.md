---
id: "admin/templates/managing-templates/schedule#user-quiet-hours"
title: "Workspace Scheduling"
heading: "User quiet hours"
group: "Administration"
order: 554
url: "/docs/admin/templates/managing-templates/schedule#user-quiet-hours"
anchor: "user-quiet-hours"
terms: ["user","quiet","hours","explains","premium","schedule","settings","during","autostop","requirement","stops","occur","admins","default","cron","timezone","environment","variable","force","users","onto","another","ignoring","custom","schedules","america","chicago","allow","coder","githubusercontent","note","feature","learn","more","configured","page","workspaces","templates","only","forcibly"]
hash: "eee50efccd67c1c3be1bd00260495d7480a3614fb7ed8e90a0443149034fb150"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CRON_TZ=America/Chicago 30 2 * * *","chunkId":"admin/templates/managing-templates/schedule#user-quiet-hours"},{"kind":"flag","literal":"--default-quiet-hours-schedule","chunkId":"admin/templates/managing-templates/schedule#user-quiet-hours"},{"kind":"flag","literal":"--allow-custom-quiet-hours","chunkId":"admin/templates/managing-templates/schedule#user-quiet-hours"},{"kind":"value","literal":"coder.com","chunkId":"admin/templates/managing-templates/schedule#user-quiet-hours"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/managing-templates/schedule#user-quiet-hours"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/managing-templates/schedule#user-quiet-hours"},{"kind":"value","literal":"user-quiet-hours.png","chunkId":"admin/templates/managing-templates/schedule#user-quiet-hours"}]
sources: [{"chunkId":"admin/templates/managing-templates/schedule#user-quiet-hours","url":"/docs/admin/templates/managing-templates/schedule#user-quiet-hours","anchor":"user-quiet-hours"}]
---

Explains user quiet hours (Premium), set in the user's schedule settings, during which autostop-requirement stops occur; admins can set a default quiet-hours cron schedule and timezone via an environment variable and can force all users onto the default with another, ignoring any custom schedules.
