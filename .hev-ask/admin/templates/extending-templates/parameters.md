---
id: "admin/templates/extending-templates/parameters"
title: "Build Parameters"
heading: null
group: "Administration"
order: 459
url: "/docs/admin/templates/extending-templates/parameters"
anchor: null
terms: ["introduces","build","parameters","prompt","users","additional","information","creating","workspace","developers","choose","properties","like","instance","size","region","repository","while","admins","hardcode","others","shows","defining","options","referencing","parameter","value","template","provider","docker","host","data","coder","registry","terraform","githubusercontent","customize","workspaces","user","create"]
hash: "f8c2e1076a72604a1e1b9560782e13c4e06a067f525f466d22802609c3025164"
mode: "agent-primary"
facts: [{"kind":"code","literal":"provider \"docker\" {\n  host = data.coder_parameter.docker_host.value\n}","chunkId":"admin/templates/extending-templates/parameters"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/templates/extending-templates/parameters"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates/parameters"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates/parameters"},{"kind":"value","literal":"parameters.png","chunkId":"admin/templates/extending-templates/parameters"}]
sources: [{"chunkId":"admin/templates/extending-templates/parameters","url":"/docs/admin/templates/extending-templates/parameters","anchor":null}]
---

Introduces build parameters, which prompt users for additional information when creating a workspace and let developers choose properties like instance size, region, or repository URL while admins hardcode others; shows defining options and referencing a parameter's value in the template.
