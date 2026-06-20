---
id: "reference/api/insights#get-insights-about-user-status-counts"
title: "Insights"
heading: "Get insights about user status counts"
group: "Reference"
order: 1325
url: "/docs/reference/api/insights#get-insights-about-user-status-counts"
anchor: "get-insights-about-user-status-counts"
terms: ["insights","about","user","status","counts","returns","users","time","configurable","iana","timezone","example","request","curl","http","coder","server","8080","accept","application","json","session","token","property1","count","date","2019","24t14","property2","offset","section","tools","ietf","codersdk","getuserstatuscountsresponse","code","samples","apikey","parameters","name"]
hash: "4bd44517a32c6fe6277be210aedb897e104c3f8d5e9b2b24bb4e7323751e8ac5"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/insights/user-status-counts \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"code","literal":"{\n  \"status_counts\": {\n    \"property1\": [\n      {\n        \"count\": 10,\n        \"date\": \"2019-08-24T14:15:22Z\"\n      }\n    ],\n    \"property2\": [\n      {\n        \"count\": 10,\n        \"date\": \"2019-08-24T14:15:22Z\"\n      }\n    ]\n  }\n}","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"code","literal":"GET /api/v2/insights/user-status-counts","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"code","literal":"timezone","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"code","literal":"tz_offset","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"value","literal":"section-6","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"value","literal":"e.g","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"value","literal":"codersdk.GetUserStatusCountsResponse","chunkId":"reference/api/insights#get-insights-about-user-status-counts"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/insights#get-insights-about-user-status-counts"}]
sources: [{"chunkId":"reference/api/insights#get-insights-about-user-status-counts","url":"/docs/reference/api/insights#get-insights-about-user-status-counts","anchor":"get-insights-about-user-status-counts"}]
---

Returns counts of users by status over time, configurable by IANA timezone.
