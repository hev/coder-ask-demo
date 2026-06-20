---
id: "admin/monitoring/logs#coderd-logs"
title: "Logs"
heading: "coderd Logs"
group: "Administration"
order: 248
url: "/docs/admin/monitoring/logs#coderd-logs"
anchor: "coderd-logs"
terms: ["coderd","logs","describes","coder","server","human","readable","default","accessed","kubectl","journalctl","depending","deployment","covers","configuring","format","location","filtering","notes","these","capture","errors","audit","user","activity","single","sign","events","namespace","logging","json","filter","debug","exports","standard","output","access","kubernetes","deployed","host"]
hash: "ddfcbaca98da5e3ad8810656759563ed2eca00395927990f0853dc0cc00af096"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coderd","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"code","literal":"kubectl logs deployment/coder -n \u003ccoder-namespace\u003e","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"code","literal":"journalctl -u coder","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"code","literal":"CODER_LOGGING_HUMAN","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"code","literal":"CODER_LOGGING_JSON","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"code","literal":"CODER_LOG_FILTER","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"code","literal":".*","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"code","literal":"DEBUG","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"flag","literal":"--log-human","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"flag","literal":"--log-json","chunkId":"admin/monitoring/logs#coderd-logs"},{"kind":"flag","literal":"-l---log-filter","chunkId":"admin/monitoring/logs#coderd-logs"}]
sources: [{"chunkId":"admin/monitoring/logs#coderd-logs","url":"/docs/admin/monitoring/logs#coderd-logs","anchor":"coderd-logs"}]
---

Describes the Coder server logs, which are human-readable by default and accessed via kubectl or journalctl depending on deployment. Covers configuring log format, location, and filtering, and notes these logs capture server errors, audit logs, user activity, and single sign-on events.
