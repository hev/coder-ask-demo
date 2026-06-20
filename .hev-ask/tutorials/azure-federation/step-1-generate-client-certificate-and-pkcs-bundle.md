---
id: "tutorials/azure-federation#step-1-generate-client-certificate-and-pkcs-bundle"
title: "Azure Federation"
heading: "Step 1: Generate Client Certificate and PKCS bundle"
group: "Tutorials"
order: 2565
url: "/docs/tutorials/azure-federation#step-1-generate-client-certificate-and-pkcs-bundle"
anchor: "step-1-generate-client-certificate-and-pkcs-bundle"
terms: ["step","generate","client","certificate","pkcs","bundle","private","self","signed","coder","authenticate","azure","password","protected","file","provisioner","openssl","subj","myclientcertificate","mycompany","newkey","4096","sha256","days","nodes","x509","keyout","pkcs12","export","pass","pa55w0rd123","inkey","need","create","authentication","below","command","next","azurerm","provider"]
hash: "14508299a40fb148a06ce697a286c5f6b7f9eb747e144c663c9b9000e7d8bb4e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"openssl req -subj '/CN=myclientcertificate/O=MyCompany, Inc./ST=CA/C=US' \\\n  -new -newkey rsa:4096 -sha256 -days 730 -nodes -x509 -keyout client.key -out client.crt","chunkId":"tutorials/azure-federation#step-1-generate-client-certificate-and-pkcs-bundle"},{"kind":"code","literal":"openssl pkcs12 -export -password pass:\"Pa55w0rd123\" -out client.pfx -inkey client.key -in client.crt","chunkId":"tutorials/azure-federation#step-1-generate-client-certificate-and-pkcs-bundle"},{"kind":"code","literal":".pfx","chunkId":"tutorials/azure-federation#step-1-generate-client-certificate-and-pkcs-bundle"}]
sources: [{"chunkId":"tutorials/azure-federation#step-1-generate-client-certificate-and-pkcs-bundle","url":"/docs/tutorials/azure-federation#step-1-generate-client-certificate-and-pkcs-bundle","anchor":"step-1-generate-client-certificate-and-pkcs-bundle"}]
---

Generate the private key and self-signed certificate Coder will use to authenticate to Azure, then bundle them into a password-protected PKCS file for the provisioner.
