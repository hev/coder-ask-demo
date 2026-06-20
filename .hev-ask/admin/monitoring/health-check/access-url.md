---
id: "admin/monitoring/health-check#access-url"
title: "Health Check"
heading: "Access URL"
group: "Administration"
order: 242
url: "/docs/admin/monitoring/health-check#access-url"
anchor: "access-url"
terms: ["access","describes","health","checks","coder","periodically","requests","endpoint","expecting","lists","error","codes","unset","invalid","failed","fetch","causes","like","firewall","reverse","proxy","certificate","issues","unexpected","response","troubleshooting","steps","curl","healthz","expected","output","trying","connected","https","company","port","parse","healthzresponse","section","shows"]
hash: "b0ca16b74e010f74da5955cdd9c624083f08059926d76ffd75fc6e77f3b30324"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -v ${CODER_ACCESS_URL}/healthz\n# Expected output:\n# *   Trying XXX.XXX.XXX.XXX:443\n# * Connected to https://coder.company.com (XXX.XXX.XXX.XXX) port 443 (#0)\n# [...]\n# OK","chunkId":"admin/monitoring/health-check#access-url"},{"kind":"code","literal":"${CODER_ACCESS_URL}/healthz","chunkId":"admin/monitoring/health-check#access-url"},{"kind":"code","literal":"200 OK","chunkId":"admin/monitoring/health-check#access-url"},{"kind":"code","literal":"OK","chunkId":"admin/monitoring/health-check#access-url"},{"kind":"code","literal":"url.Parse","chunkId":"admin/monitoring/health-check#access-url"},{"kind":"code","literal":"https://dev.coder.com/","chunkId":"admin/monitoring/health-check#access-url"},{"kind":"code","literal":"/healthz","chunkId":"admin/monitoring/health-check#access-url"},{"kind":"code","literal":"HealthzResponse","chunkId":"admin/monitoring/health-check#access-url"},{"kind":"value","literal":"pkg.go.dev","chunkId":"admin/monitoring/health-check#access-url"},{"kind":"value","literal":"go.dev","chunkId":"admin/monitoring/health-check#access-url"}]
sources: [{"chunkId":"admin/monitoring/health-check#access-url","url":"/docs/admin/monitoring/health-check#access-url","anchor":"access-url"}]
---

Describes the access URL health checks, where Coder periodically requests its own health endpoint expecting a 200 OK. Lists the error codes for an unset URL, an invalid URL, a failed fetch (with causes like DNS, firewall, reverse proxy, or certificate issues), and an unexpected non-200 response, with troubleshooting steps for each.
