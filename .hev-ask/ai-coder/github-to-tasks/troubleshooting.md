---
id: "ai-coder/github-to-tasks#troubleshooting"
title: "Create a GitHub to Coder Tasks Workflow"
heading: "Troubleshooting"
group: "Run AI Coding Agents in Coder"
order: 940
url: "/docs/ai-coder/github-to-tasks#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","provides","github","tasks","workflow","covering","unlinked","account","link","under","external","auth","insufficient","token","permissions","returning","forbidden","error","template","found","wrong","name","organization","authentication","failures","after","long","runs","caused","expiring","task","cause","remediation","check","still","works","curl","authorization","https","user"]
hash: "6aaf2cb6ce1e6ca3ba3d1213a7c15a49f6b63c7f1c15945cec7ee0b23bf124c0"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Check if the token still works\ncurl -H \"Authorization: token ${GITHUB_TOKEN}\" \\\n  https://api.github.com/user","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"https://\u003cyour-coder-url\u003e/settings/external-auth","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"coder","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"coder-token","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"https://\u003cyour-coder-url\u003e/deployment/general","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"coder-template-name","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"coder templates list --org your-org-name","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"coder-organization","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"gh","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"authentication failed","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"Bad credentials","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"HTTP 401 Unauthorized","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"code","literal":"error getting credentials","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"value","literal":"coder.com","chunkId":"ai-coder/github-to-tasks#troubleshooting"},{"kind":"value","literal":"github.com","chunkId":"ai-coder/github-to-tasks#troubleshooting"}]
sources: [{"chunkId":"ai-coder/github-to-tasks#troubleshooting","url":"/docs/ai-coder/github-to-tasks#troubleshooting","anchor":"troubleshooting"}]
---

Provides troubleshooting for the GitHub-to-Tasks workflow, covering an unlinked GitHub account (link it under external auth), insufficient token permissions returning a forbidden error, a template-not-found error from a wrong name or organization, and authentication failures after long runs caused by the GitHub token expiring mid-task, each with its cause and remediation.
