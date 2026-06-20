---
id: "reference/api/enterprise#add-new-license"
title: "Enterprise"
heading: "Add new license"
group: "Reference"
order: 1213
url: "/docs/reference/api/enterprise#add-new-license"
anchor: "add-new-license"
terms: ["license","uploads","unlock","enterprise","premium","entitlements","returning","stored","parsed","claims","example","request","curl","post","http","coder","server","8080","licenses","content","type","application","json","accept","session","token","string","uploaded","2019","24t14","uuid","095be615","a8ad","4c33","8e9c","c7612fbf6c9f","body","section","codersdk","addlicenserequest"]
hash: "8b25e1ceb04d2b1d0eb3d4acc39ff97d6562f684004c60d26d244a0ecc35519b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/licenses \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"code","literal":"{\n  \"license\": \"string\"\n}","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"code","literal":"{\n  \"claims\": {},\n  \"id\": 0,\n  \"uploaded_at\": \"2019-08-24T14:15:22Z\",\n  \"uuid\": \"095be615-a8ad-4c33-8e9c-c7612fbf6c9f\"\n}","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"code","literal":"POST /api/v2/licenses","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"value","literal":"codersdk.AddLicenseRequest","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"value","literal":"codersdk.License","chunkId":"reference/api/enterprise#add-new-license"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/enterprise#add-new-license"}]
sources: [{"chunkId":"reference/api/enterprise#add-new-license","url":"/docs/reference/api/enterprise#add-new-license","anchor":"add-new-license"}]
---

Uploads a new license to unlock Enterprise/Premium entitlements, returning the stored license with its parsed claims.
