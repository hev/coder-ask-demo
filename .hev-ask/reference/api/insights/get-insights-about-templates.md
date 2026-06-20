---
id: "reference/api/insights#get-insights-about-templates"
title: "Insights"
heading: "Get insights about templates"
group: "Reference"
order: 1322
url: "/docs/reference/api/insights#get-insights-about-templates"
anchor: "get-insights-about-templates"
terms: ["insights","about","templates","returns","template","usage","time","range","including","active","users","seconds","parameter","optionally","interval","example","request","curl","http","coder","server","8080","start","2019","24t14","3a15","3a22z","week","accept","application","json","session","token","section","tools","ietf","codersdk","templateinsightsresponse","code","samples"]
hash: "b2cc1e9b657a8ff2512240512386c07282b952c6cc97fc0671cbb6d8daa8bfc6"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/insights/templates?start_time=2019-08-24T14%3A15%3A22Z\u0026end_time=2019-08-24T14%3A15%3A22Z\u0026interval=week \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"code","literal":"GET /api/v2/insights/templates","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"code","literal":"start_time","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"code","literal":"end_time","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"code","literal":"interval","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"code","literal":"template_ids","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"code","literal":"day","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"code","literal":"week","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"value","literal":"section-6","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"value","literal":"codersdk.TemplateInsightsResponse","chunkId":"reference/api/insights#get-insights-about-templates"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/insights#get-insights-about-templates"}]
sources: [{"chunkId":"reference/api/insights#get-insights-about-templates","url":"/docs/reference/api/insights#get-insights-about-templates","anchor":"get-insights-about-templates"}]
---

Returns template usage insights over a time range, including active users, app usage seconds, and parameter usage, optionally per interval.
