---
id: "admin/integrations/jfrog-artifactory#provisioner-authentication"
title: "JFrog Artifactory"
heading: "Provisioner Authentication"
group: "Administration"
order: 192
url: "/docs/admin/integrations/jfrog-artifactory#provisioner-authentication"
anchor: "provisioner-authentication"
terms: ["provisioner","authentication","describes","official","coder","modules","authenticating","templates","artifactory","jfrog","oauth","module","self","hosted","instances","issues","user","scoped","tokens","external","auth","flow","token","uses","admin","stored","sensitive","terraform","variable","mint","both","saas","never","exposed","developers","workspaces","example","template","available","those"]
hash: "571b702ea6b910e44bc4af1e4744a8adeecc715ad0625649562578e3a4251a1c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"values.yaml","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"code","literal":"CODER_URL","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"code","literal":"https://JFROG_URL/ui/admin/configuration/integrations/app-integrations/new","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"code","literal":"Custom Integration","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"code","literal":"JFROG_URL","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"code","literal":"applied-permissions/admin","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"value","literal":"i.e","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"value","literal":"example.jfrog.io","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"},{"kind":"value","literal":"github.com","chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication"}]
sources: [{"chunkId":"admin/integrations/jfrog-artifactory#provisioner-authentication","url":"/docs/admin/integrations/jfrog-artifactory#provisioner-authentication","anchor":"provisioner-authentication"}]
---

Describes two official Coder modules for authenticating templates with Artifactory: a JFrog-OAuth module for self-hosted instances that issues user-scoped tokens via Coder's external-auth OAuth flow, and a JFrog-Token module that uses an admin-scoped token (stored as a sensitive Terraform variable) to mint per-user tokens for both SaaS and self-hosted instances. The admin token is never exposed to developers or stored in workspaces, and an example template is available for those not using the modules.
