---
id: "reference/api/templates#evaluate-dynamic-parameters-for-template-version"
title: "Templates"
heading: "Evaluate dynamic parameters for template version"
group: "Reference"
order: 1929
url: "/docs/reference/api/templates#evaluate-dynamic-parameters-for-template-version"
anchor: "evaluate-dynamic-parameters-for-template-version"
terms: ["evaluate","dynamic","parameters","template","version","evaluates","given","user","supplied","inputs","example","request","curl","post","http","coder","server","8080","templateversions","templateversion","content","type","application","json","accept","session","token","property1","string","property2","owner","8826ee2e","7933","4665","aef2","2393f84a0d05","body","section","codersdk","dynamicparametersrequest"]
hash: "194d553b439b4b1e8242939ebb2ad0ab1a29ecf74ec93bb379e1c37fc61a008e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/templateversions/{templateversion}/dynamic-parameters/evaluate \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"code","literal":"{\n  \"id\": 0,\n  \"inputs\": {\n    \"property1\": \"string\",\n    \"property2\": \"string\"\n  },\n  \"owner_id\": \"8826ee2e-7933-4665-aef2-2393f84a0d05\"\n}","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"code","literal":"POST /api/v2/templateversions/{templateversion}/dynamic-parameters/evaluate","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"code","literal":"body","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"value","literal":"codersdk.DynamicParametersRequest","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"value","literal":"codersdk.DynamicParametersResponse","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version"}]
sources: [{"chunkId":"reference/api/templates#evaluate-dynamic-parameters-for-template-version","url":"/docs/reference/api/templates#evaluate-dynamic-parameters-for-template-version","anchor":"evaluate-dynamic-parameters-for-template-version"}]
---

Evaluates dynamic parameters for a template version given a set of user-supplied inputs.
