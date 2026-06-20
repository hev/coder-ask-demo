---
id: "reference/api/enterprise#get-user-quiet-hours-schedule"
title: "Enterprise"
heading: "Get user quiet hours schedule"
group: "Reference"
order: 1254
url: "/docs/reference/api/enterprise#get-user-quiet-hours-schedule"
anchor: "get-user-quiet-hours-schedule"
terms: ["user","quiet","hours","schedule","returns","including","whether","default","time","timezone","next","window","start","example","request","curl","http","coder","server","8080","users","accept","application","json","session","token","2019","24t14","string","true","array","item","section","tools","ietf","codersdk","userquiethoursscheduleresponse","code","samples","apikey"]
hash: "eb107ebbf00ca3dce7cc369e0a3f9761d1ce6ba9e762a3627af2ad8e27c553b9"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/quiet-hours \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"[\n  {\n    \"next\": \"2019-08-24T14:15:22Z\",\n    \"raw_schedule\": \"string\",\n    \"time\": \"string\",\n    \"timezone\": \"string\",\n    \"user_can_set\": true,\n    \"user_set\": true\n  }\n]","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"GET /api/v2/users/{user}/quiet-hours","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"user","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"» next","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"» raw_schedule","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"» time","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"» timezone","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"» user_can_set","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"code","literal":"» user_set","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"value","literal":"codersdk.UserQuietHoursScheduleResponse","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule"}]
sources: [{"chunkId":"reference/api/enterprise#get-user-quiet-hours-schedule","url":"/docs/reference/api/enterprise#get-user-quiet-hours-schedule","anchor":"get-user-quiet-hours-schedule"}]
---

Returns a user's quiet hours schedule, including whether it is user-set or the default, the time and timezone, and the next window start.
