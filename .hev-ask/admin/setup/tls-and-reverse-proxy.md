---
id: "admin/setup#tls-and-reverse-proxy"
title: "Setup"
heading: "TLS and Reverse Proxy"
group: "Administration"
order: 372
url: "/docs/admin/setup#tls-and-reverse-proxy"
anchor: "tls-and-reverse-proxy"
terms: ["reverse","proxy","covers","serving","coder","either","directly","certificate","configuration","behind","such","apache","caddy","nginx","letsencrypt","includes","kubernetes","specific","steps","create","secret","reference","helm","chart","noting","must","match","wildcard","domain","kubectl","namespace","cert","secretname","alternatively","ingress","controller","terminate","following","values","enable"]
hash: "9f8dfb14d51e1e589d0c92f124c6cdfac3c2ad08fc04da1cca2857d1e27c88ba"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl create secret tls coder-tls -n \u003ccoder-namespace\u003e --key=\"tls.key\" --cert=\"tls.crt\"","chunkId":"admin/setup#tls-and-reverse-proxy"},{"kind":"code","literal":"coder:\n     tls:\n         secretName:\n         - coder-tls\n\n     # Alternatively, if you use an Ingress controller to terminate TLS,\n     # set the following values:\n     ingress:\n         enable: true\n         secretName: coder-tls\n         wildcardSecretName: coder-tls","chunkId":"admin/setup#tls-and-reverse-proxy"},{"kind":"code","literal":"CODER_TLS_ENABLE","chunkId":"admin/setup#tls-and-reverse-proxy"},{"kind":"code","literal":".key","chunkId":"admin/setup#tls-and-reverse-proxy"},{"kind":"code","literal":".crt","chunkId":"admin/setup#tls-and-reverse-proxy"},{"kind":"code","literal":"*.example.coder.com","chunkId":"admin/setup#tls-and-reverse-proxy"}]
sources: [{"chunkId":"admin/setup#tls-and-reverse-proxy","url":"/docs/admin/setup#tls-and-reverse-proxy","anchor":"tls-and-reverse-proxy"}]
---

Covers serving Coder over TLS either directly with certificate configuration or behind a reverse proxy (such as Apache, Caddy, NGINX, or via LetsEncrypt). Includes Kubernetes-specific steps to create a TLS secret and reference it in the Helm chart, noting the certificate must match the wildcard domain.
