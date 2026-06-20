---
id: "install/kubernetes#load-balancing-considerations"
title: "Kubernetes"
heading: "Load balancing considerations"
group: "Install"
order: 1034
url: "/docs/install/kubernetes#load-balancing-considerations"
anchor: "load-balancing-considerations"
terms: ["load","balancing","considerations","discusses","azure","choosing","network","classic","balancer","setting","session","affinity","traffic","policy","preserving","client","trusted","header","configuration","application","gateway","websocket","support","coder","service","type","loadbalancer","sessionaffinity","none","externaltrafficpolicy","local","annotations","beta","kubernetes","name","proxy","headers","value","forwarded","origins"]
hash: "0fe37cceea78e8408fb9661a9670668d42a3505c7eb5e7500fbc312dd93145af"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder:\n  service:\n    type: LoadBalancer\n    sessionAffinity: None","chunkId":"install/kubernetes#load-balancing-considerations"},{"kind":"code","literal":"coder:\n  service:\n    externalTrafficPolicy: Local\n    sessionAffinity: None\n    annotations: { service.beta.kubernetes.io/aws-load-balancer-type: \"nlb\" }","chunkId":"install/kubernetes#load-balancing-considerations"},{"kind":"code","literal":"coder:\n  env:\n    - name: CODER_PROXY_TRUSTED_HEADERS\n      value: X-Forwarded-For\n    - name: CODER_PROXY_TRUSTED_ORIGINS\n      value: 10.0.0.1/8 # this will be the CIDR range of your Load Balancer IP address","chunkId":"install/kubernetes#load-balancing-considerations"},{"kind":"code","literal":"LoadBalancer","chunkId":"install/kubernetes#load-balancing-considerations"},{"kind":"code","literal":"values.yaml","chunkId":"install/kubernetes#load-balancing-considerations"},{"kind":"code","literal":"externalTrafficPolicy","chunkId":"install/kubernetes#load-balancing-considerations"},{"kind":"code","literal":"Cluster","chunkId":"install/kubernetes#load-balancing-considerations"},{"kind":"code","literal":"Local","chunkId":"install/kubernetes#load-balancing-considerations"},{"kind":"value","literal":"learn.microsoft.com","chunkId":"install/kubernetes#load-balancing-considerations"}]
sources: [{"chunkId":"install/kubernetes#load-balancing-considerations","url":"/docs/install/kubernetes#load-balancing-considerations","anchor":"load-balancing-considerations"}]
---

Discusses load balancing on AWS and Azure: choosing a network over classic load balancer, setting session affinity and traffic policy, preserving client IPs via trusted-header configuration, and using the Azure Application Gateway for websocket and TLS support.
