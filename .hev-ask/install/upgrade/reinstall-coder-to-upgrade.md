---
id: "install/upgrade#reinstall-coder-to-upgrade"
title: "Upgrading"
heading: "Reinstall Coder to upgrade"
group: "Install"
order: 1099
url: "/docs/install/upgrade#reinstall-coder-to-upgrade"
anchor: "reinstall-coder-to-upgrade"
terms: ["reinstall","coder","upgrade","explains","upgrading","means","reinstalling","original","install","method","covering","script","service","restart","docker","compose","kubernetes","helm","windows","curl","https","systemctl","daemon","reload","pull","winget","github","server","installed","below","command","host","running","system","other","methods","container","installation","unpack","binary"]
hash: "1ab24682f9a1b8acdf5ff7d6a9ca99528ea3475d5bac754a7d73472ef31303af"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -L https://coder.com/install.sh | sh","chunkId":"install/upgrade#reinstall-coder-to-upgrade"},{"kind":"code","literal":"systemctl daemon-reload\n   systemctl restart coder","chunkId":"install/upgrade#reinstall-coder-to-upgrade"},{"kind":"code","literal":"docker-compose pull coder \u0026\u0026 docker-compose up -d coder","chunkId":"install/upgrade#reinstall-coder-to-upgrade"},{"kind":"code","literal":"winget install Coder.Coder","chunkId":"install/upgrade#reinstall-coder-to-upgrade"},{"kind":"code","literal":"install.sh","chunkId":"install/upgrade#reinstall-coder-to-upgrade"},{"kind":"code","literal":"systemctl","chunkId":"install/upgrade#reinstall-coder-to-upgrade"},{"kind":"code","literal":"docker-compose","chunkId":"install/upgrade#reinstall-coder-to-upgrade"},{"kind":"code","literal":"coder","chunkId":"install/upgrade#reinstall-coder-to-upgrade"},{"kind":"value","literal":"github.com","chunkId":"install/upgrade#reinstall-coder-to-upgrade"}]
sources: [{"chunkId":"install/upgrade#reinstall-coder-to-upgrade","url":"/docs/install/upgrade#reinstall-coder-to-upgrade","anchor":"reinstall-coder-to-upgrade"}]
---

Explains that upgrading means reinstalling Coder with your original install method, covering the install script with a service restart, Docker Compose, Kubernetes via Helm, the AWS AMI, and Windows.
