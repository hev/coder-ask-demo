---
id: "reference/api/applications#get-applications-host"
title: "Applications"
heading: "Get applications host"
group: "Reference"
order: 1161
url: "/docs/reference/api/applications#get-applications-host"
anchor: "get-applications-host"
terms: ["applications","host","documents","endpoint","returns","serve","workspace","example","request","curl","http","coder","server","8080","accept","application","json","session","token","string","section","tools","ietf","codersdk","apphostresponse","code","samples","apikey","responses","response","status","meaning","description","schema","perform","operation","must","authenticated","learn","more"]
hash: "f12f61508c8cd5d234eabab625f38b74bcbb659a89c3c7fa7ecebec0f5838201"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/applications/host \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/applications#get-applications-host"},{"kind":"code","literal":"{\n  \"host\": \"string\"\n}","chunkId":"reference/api/applications#get-applications-host"},{"kind":"code","literal":"GET /api/v2/applications/host","chunkId":"reference/api/applications#get-applications-host"},{"kind":"value","literal":"section-6","chunkId":"reference/api/applications#get-applications-host"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/applications#get-applications-host"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/applications#get-applications-host"},{"kind":"value","literal":"codersdk.AppHostResponse","chunkId":"reference/api/applications#get-applications-host"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/applications#get-applications-host"}]
sources: [{"chunkId":"reference/api/applications#get-applications-host","url":"/docs/reference/api/applications#get-applications-host","anchor":"get-applications-host"}]
---

Documents the endpoint that returns the host used to serve workspace applications.
