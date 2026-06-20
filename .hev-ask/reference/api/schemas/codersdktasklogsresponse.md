---
id: "reference/api/schemas#codersdktasklogsresponse"
title: "Schemas"
heading: "codersdk.TaskLogsResponse"
group: "Reference"
order: 1701
url: "/docs/reference/api/schemas#codersdktasklogsresponse"
anchor: "codersdktasklogsresponse"
terms: ["codersdk","tasklogsresponse","response","payload","returned","task","logs","endpoint","coder","public","content","string","time","2019","24t14","type","input","snapshot","true","tasklogentry","snapshotat","properties","name","required","restrictions","description","array","false","boolean"]
hash: "bfa83155d7c62f25be8c5db68b782b1548bc99df4ccbfa0dde756e6de0c4baf0"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"logs\": [\n    {\n      \"content\": \"string\",\n      \"id\": 0,\n      \"time\": \"2019-08-24T14:15:22Z\",\n      \"type\": \"input\"\n    }\n  ],\n  \"snapshot\": true,\n  \"snapshot_at\": \"string\"\n}","chunkId":"reference/api/schemas#codersdktasklogsresponse"},{"kind":"code","literal":"logs","chunkId":"reference/api/schemas#codersdktasklogsresponse"},{"kind":"code","literal":"snapshot","chunkId":"reference/api/schemas#codersdktasklogsresponse"},{"kind":"code","literal":"snapshot_at","chunkId":"reference/api/schemas#codersdktasklogsresponse"},{"kind":"value","literal":"codersdk.TaskLogsResponse","chunkId":"reference/api/schemas#codersdktasklogsresponse"},{"kind":"value","literal":"codersdk.TaskLogEntry","chunkId":"reference/api/schemas#codersdktasklogsresponse"}]
sources: [{"chunkId":"reference/api/schemas#codersdktasklogsresponse","url":"/docs/reference/api/schemas#codersdktasklogsresponse","anchor":"codersdktasklogsresponse"}]
---

Response payload returned by the task logs endpoint in the Coder SDK / public API.
