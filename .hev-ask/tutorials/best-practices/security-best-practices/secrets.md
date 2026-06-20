---
id: "tutorials/best-practices/security-best-practices#secrets"
title: "Security - best practices"
heading: "Secrets"
group: "Tutorials"
order: 2592
url: "/docs/tutorials/best-practices/security-best-practices#secrets"
anchor: "secrets"
terms: ["secrets","never","directly","templates","instead","fetch","build","time","manager","pass","sensitive","terraform","variables","collect","coder","parameters","revoke","accidentally","committed","since","template","versions","persist","indefinitely","also","encrypt","storage","gitops","dedicated","account","code","review","changes","tfvars","true","main","master","registry","docs","github"]
hash: "c7ec2d7340a19a6bbb8ddabe6fc831cc794941bc95b5752b86aca726ee149b74"
mode: "agent-primary"
facts: [{"kind":"code","literal":".tfvars","chunkId":"tutorials/best-practices/security-best-practices#secrets"},{"kind":"code","literal":"TF_VAR_*","chunkId":"tutorials/best-practices/security-best-practices#secrets"},{"kind":"code","literal":"sensitive = true","chunkId":"tutorials/best-practices/security-best-practices#secrets"},{"kind":"code","literal":"main","chunkId":"tutorials/best-practices/security-best-practices#secrets"},{"kind":"code","literal":"master","chunkId":"tutorials/best-practices/security-best-practices#secrets"},{"kind":"value","literal":"registry.terraform.io","chunkId":"tutorials/best-practices/security-best-practices#secrets"},{"kind":"value","literal":"docs.github.com","chunkId":"tutorials/best-practices/security-best-practices#secrets"}]
sources: [{"chunkId":"tutorials/best-practices/security-best-practices#secrets","url":"/docs/tutorials/best-practices/security-best-practices#secrets","anchor":"secrets"}]
---

Never put secrets directly in templates; instead fetch them at build time from a secrets manager, pass them as sensitive Terraform variables, or collect them via Coder parameters, and revoke any secrets accidentally committed since template versions persist indefinitely; also encrypt template storage and use GitOps with a dedicated account and code review for template changes.
