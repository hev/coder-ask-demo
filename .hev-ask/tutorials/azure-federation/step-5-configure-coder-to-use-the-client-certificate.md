---
id: "tutorials/azure-federation#step-5-configure-coder-to-use-the-client-certificate"
title: "Azure Federation"
heading: "Step 5: Configure Coder to use the Client Certificate"
group: "Tutorials"
order: 2569
url: "/docs/tutorials/azure-federation#step-5-configure-coder-to-use-the-client-certificate"
anchor: "step-5-configure-coder-to-use-the-client-certificate"
terms: ["step","configure","coder","client","certificate","mount","azure","identifiers","deployment","kubernetes","secrets","corresponding","environment","variables","helm","chart","upgrade","apply","kubectl","create","secret","generic","cert","file","path","values","yaml","uploaded","need","files","running","below","command","addition","following","application","tenant","subscription","password","next"]
hash: "72fff0eb0efe49dc8df4410286c228cf236b2baac2cf142116876389953c738b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl create secret generic -n coder azure-client-cert-secret --from-file=client.pfx=/path/to/your/client.pfx","chunkId":"tutorials/azure-federation#step-5-configure-coder-to-use-the-client-certificate"},{"kind":"code","literal":"helm upgrade coder coder-v2/coder -n coder -f values.yaml","chunkId":"tutorials/azure-federation#step-5-configure-coder-to-use-the-client-certificate"},{"kind":"code","literal":".pfx","chunkId":"tutorials/azure-federation#step-5-configure-coder-to-use-the-client-certificate"},{"kind":"code","literal":"helm","chunkId":"tutorials/azure-federation#step-5-configure-coder-to-use-the-client-certificate"}]
sources: [{"chunkId":"tutorials/azure-federation#step-5-configure-coder-to-use-the-client-certificate","url":"/docs/tutorials/azure-federation#step-5-configure-coder-to-use-the-client-certificate","anchor":"step-5-configure-coder-to-use-the-client-certificate"}]
---

Mount the certificate and Azure identifiers into the Coder deployment as Kubernetes secrets, set the corresponding ARM environment variables in the Helm chart, and upgrade Coder to apply them.
