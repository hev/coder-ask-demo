---
id: "reference/api/insights#get-insights-about-user-latency"
title: "Insights"
heading: "Get insights about user latency"
group: "Reference"
order: 1324
url: "/docs/reference/api/insights#get-insights-about-user-latency"
anchor: "get-insights-about-user-latency"
terms: ["insights","about","user","latency","returns","connection","percentiles","time","range","optionally","filtered","templates","example","request","curl","http","coder","server","8080","start","2019","24t14","3a15","3a22z","accept","application","json","session","token","template","section","tools","ietf","codersdk","userlatencyinsightsresponse","code","samples","starttime","endtime","apikey"]
hash: "2fcda908b141e7f9ba8db1d8f78ee54be6baea344695bf72eca31823fd47882b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/insights/user-latency?start_time=2019-08-24T14%3A15%3A22Z\u0026end_time=2019-08-24T14%3A15%3A22Z \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/insights#get-insights-about-user-latency"},{"kind":"code","literal":"GET /api/v2/insights/user-latency","chunkId":"reference/api/insights#get-insights-about-user-latency"},{"kind":"code","literal":"start_time","chunkId":"reference/api/insights#get-insights-about-user-latency"},{"kind":"code","literal":"end_time","chunkId":"reference/api/insights#get-insights-about-user-latency"},{"kind":"code","literal":"template_ids","chunkId":"reference/api/insights#get-insights-about-user-latency"},{"kind":"value","literal":"section-6","chunkId":"reference/api/insights#get-insights-about-user-latency"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/insights#get-insights-about-user-latency"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/insights#get-insights-about-user-latency"},{"kind":"value","literal":"codersdk.UserLatencyInsightsResponse","chunkId":"reference/api/insights#get-insights-about-user-latency"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/insights#get-insights-about-user-latency"}]
sources: [{"chunkId":"reference/api/insights#get-insights-about-user-latency","url":"/docs/reference/api/insights#get-insights-about-user-latency","anchor":"get-insights-about-user-latency"}]
---

Returns per-user connection latency percentiles over a time range, optionally filtered by templates.
