---
id: "tutorials/faqs#im-running-coder-on-a-vm-with-systemd-but-latest-release-installed-isnt-showing-up"
title: "FAQs"
heading: "I'm running coder on a VM with systemd but latest release installed isn't showing up"
group: "Tutorials"
order: 2634
url: "/docs/tutorials/faqs#im-running-coder-on-a-vm-with-systemd-but-latest-release-installed-isnt-showing-up"
anchor: "im-running-coder-on-a-vm-with-systemd-but-latest-release-installed-isnt-showing-up"
terms: ["running","coder","systemd","latest","release","installed","showing","freshly","doesn","appear","reload","daemon","restart","service","after","reinstalling","picks","changed","unit","file","rather","curl","fssl","https","install","sudo","systemctl","take","example","deployment","shared","vcpu","scenario","necessary","prevents","trying","reference","previous","since","following"]
hash: "2b1b231407fb5ddb43ab720c1108ff298eef4196e197b182b608d4c0d389e044"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -fsSL https://coder.com/install.sh | sh\nsudo systemctl daemon-reload\nsudo systemctl restart coder.service","chunkId":"tutorials/faqs#im-running-coder-on-a-vm-with-systemd-but-latest-release-installed-isnt-showing-up"},{"kind":"code","literal":"systemd","chunkId":"tutorials/faqs#im-running-coder-on-a-vm-with-systemd-but-latest-release-installed-isnt-showing-up"}]
sources: [{"chunkId":"tutorials/faqs#im-running-coder-on-a-vm-with-systemd-but-latest-release-installed-isnt-showing-up","url":"/docs/tutorials/faqs#im-running-coder-on-a-vm-with-systemd-but-latest-release-installed-isnt-showing-up","anchor":"im-running-coder-on-a-vm-with-systemd-but-latest-release-installed-isnt-showing-up"}]
---

When a freshly installed Coder release doesn't appear on a systemd VM, reload the systemd daemon and restart the Coder service after reinstalling so systemd picks up the changed unit file rather than the old service.
