---
id: "tutorials/reverse-proxy-nginx#adding-coder-deployment-subdomain"
title: "Use NGINX as a Reverse Proxy"
heading: "Adding Coder deployment subdomain"
group: "Tutorials"
order: 2688
url: "/docs/tutorials/reverse-proxy-nginx#adding-coder-deployment-subdomain"
anchor: "adding-coder-deployment-subdomain"
terms: ["adding","coder","deployment","subdomain","shows","creating","activating","nginx","site","configuration","file","linking","sites","enabled","directory","sudo","touch","available","example","3000","assumes","running","locally","create","activate"]
hash: "a64aebcb0fc5dddb0ee9bca0b6f36baee3d7b71c574ebb978b1a3222bea04c7b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo touch /etc/nginx/sites-available/coder.example.com","chunkId":"tutorials/reverse-proxy-nginx#adding-coder-deployment-subdomain"},{"kind":"code","literal":"sudo ln -s /etc/nginx/sites-available/coder.example.com /etc/nginx/sites-enabled/coder.example.com","chunkId":"tutorials/reverse-proxy-nginx#adding-coder-deployment-subdomain"},{"kind":"code","literal":"127.0.0.1:3000","chunkId":"tutorials/reverse-proxy-nginx#adding-coder-deployment-subdomain"},{"kind":"code","literal":"coder.example.com","chunkId":"tutorials/reverse-proxy-nginx#adding-coder-deployment-subdomain"}]
sources: [{"chunkId":"tutorials/reverse-proxy-nginx#adding-coder-deployment-subdomain","url":"/docs/tutorials/reverse-proxy-nginx#adding-coder-deployment-subdomain","anchor":"adding-coder-deployment-subdomain"}]
---

Shows creating and activating an NGINX site configuration file for the Coder subdomain by linking it into the sites-enabled directory.
