---
id: "tutorials/gcp-to-aws#4-generate-the-identity-token-for-the-service-account"
title: "Google to AWS Federation"
heading: "4. Generate the identity token for the service account"
group: "Tutorials"
order: 2643
url: "/docs/tutorials/gcp-to-aws#4-generate-the-identity-token-for-the-service-account"
anchor: "4-generate-the-identity-token-for-the-service-account"
terms: ["generate","identity","token","service","account","gcloud","command","carrying","email","audience","issuer","expiration","noting","elevated","permissions","required","auth","print","audiences","https","amazon","impersonate","12345","compute","veloper","gserviceaccount","include","following","payload","includes","note","client","needed"]
hash: "31c38adf0a8a1d29ea1e274efe86a9d3c486e738d25fbb01616783fe788027d4"
mode: "agent-primary"
facts: [{"kind":"code","literal":"gcloud auth print-identity-token --audiences=https://aws.amazon.com --impersonate-service-account 12345-compute@de\nveloper.gserviceaccount.com  --include-email","chunkId":"tutorials/gcp-to-aws#4-generate-the-identity-token-for-the-service-account"},{"kind":"code","literal":"gcloud","chunkId":"tutorials/gcp-to-aws#4-generate-the-identity-token-for-the-service-account"}]
sources: [{"chunkId":"tutorials/gcp-to-aws#4-generate-the-identity-token-for-the-service-account","url":"/docs/tutorials/gcp-to-aws#4-generate-the-identity-token-for-the-service-account","anchor":"4-generate-the-identity-token-for-the-service-account"}]
---

Use a gcloud command to generate an identity token for the service account (a JWT carrying the service account email, audience, issuer, and expiration), noting that elevated permissions may be required.
