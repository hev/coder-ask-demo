---
id: "install/cloud/compute-engine#configuring-coder-server"
title: "GCP Compute Engine"
heading: "Configuring Coder server"
group: "Install"
order: 1015
url: "/docs/install/cloud/compute-engine#configuring-coder-server"
anchor: "configuring-coder-server"
terms: ["configuring","coder","server","explains","configured","through","side","flags","environment","variables","shows","editing","file","console","followed","service","restart","ubuntu","public","ipv4","sudo","edit","config","systemctl","daemon","reload","primarily","given","created","added","pairs","launching","instance","configure","deployment","logging"]
hash: "d7eb004470e41389e77f6af66f73e106e8aaf3998830e29665a22e90606b10e2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"ssh ubuntu@\u003cgcp-public-IPv4\u003e\nsudo vim /etc/coder.d/coder.env # edit config\nsudo systemctl daemon-reload\nsudo systemctl restart coder # restart Coder","chunkId":"install/cloud/compute-engine#configuring-coder-server"}]
sources: [{"chunkId":"install/cloud/compute-engine#configuring-coder-server","url":"/docs/install/cloud/compute-engine#configuring-coder-server","anchor":"configuring-coder-server"}]
---

Explains that Coder is configured through server-side flags and environment variables, and shows editing the env file over SSH or the console followed by a service restart.
