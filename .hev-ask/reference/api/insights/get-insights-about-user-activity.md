---
id: "reference/api/insights#get-insights-about-user-activity"
title: "Insights"
heading: "Get insights about user activity"
group: "Reference"
order: 1323
url: "/docs/reference/api/insights#get-insights-about-user-activity"
anchor: "get-insights-about-user-activity"
terms: ["insights","about","user","activity","returns","active","seconds","template","time","range","optionally","filtered","templates","example","request","curl","http","coder","server","8080","start","2019","24t14","3a15","3a22z","accept","application","json","session","token","section","tools","ietf","codersdk","useractivityinsightsresponse","code","samples","starttime","endtime","apikey"]
hash: "151c6032513811041fa94ab87170ca923f768ec580c6f8437aa7237ba74dffe0"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/insights/user-activity?start_time=2019-08-24T14%3A15%3A22Z\u0026end_time=2019-08-24T14%3A15%3A22Z \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/insights#get-insights-about-user-activity"},{"kind":"code","literal":"GET /api/v2/insights/user-activity","chunkId":"reference/api/insights#get-insights-about-user-activity"},{"kind":"code","literal":"start_time","chunkId":"reference/api/insights#get-insights-about-user-activity"},{"kind":"code","literal":"end_time","chunkId":"reference/api/insights#get-insights-about-user-activity"},{"kind":"code","literal":"template_ids","chunkId":"reference/api/insights#get-insights-about-user-activity"},{"kind":"value","literal":"section-6","chunkId":"reference/api/insights#get-insights-about-user-activity"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/insights#get-insights-about-user-activity"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/insights#get-insights-about-user-activity"},{"kind":"value","literal":"codersdk.UserActivityInsightsResponse","chunkId":"reference/api/insights#get-insights-about-user-activity"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/insights#get-insights-about-user-activity"}]
sources: [{"chunkId":"reference/api/insights#get-insights-about-user-activity","url":"/docs/reference/api/insights#get-insights-about-user-activity","anchor":"get-insights-about-user-activity"}]
---

Returns per-user activity insights (active seconds by template) over a time range, optionally filtered by templates.
