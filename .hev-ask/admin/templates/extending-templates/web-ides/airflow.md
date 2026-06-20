---
id: "admin/templates/extending-templates/web-ides#airflow"
title: "Web IDEs and Coder Apps"
heading: "Airflow"
group: "Administration"
order: 509
url: "/docs/admin/templates/extending-templates/web-ides#airflow"
anchor: "airflow"
terms: ["airflow","shows","configuring","agent","coder","apache","subdomain","access","registry","module","including","health","check","source","modules","version","main","true","githubusercontent","port","forward","configure","coderapp","like","notice","configuration","resource","coderagent","linux","arch","amd64","home","startupscript","bash","install","start","pip3","local","standalone","agentid"]
hash: "0b91c03e55eea6a7b4a074e1d6cac22a5ce2301f04b34294bd92e202485af21e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"airflow\" {\n  source   = \"registry.coder.com/modules/airflow/coder\"\n  version  = \"1.0.13\"\n  agent_id = coder_agent.main.id\n}","chunkId":"admin/templates/extending-templates/web-ides#airflow"},{"kind":"code","literal":"coder_app","chunkId":"admin/templates/extending-templates/web-ides#airflow"},{"kind":"code","literal":"subdomain=true","chunkId":"admin/templates/extending-templates/web-ides#airflow"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/templates/extending-templates/web-ides#airflow"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates/web-ides#airflow"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates/web-ides#airflow"},{"kind":"value","literal":"airflow-port-forward.png","chunkId":"admin/templates/extending-templates/web-ides#airflow"}]
sources: [{"chunkId":"admin/templates/extending-templates/web-ides#airflow","url":"/docs/admin/templates/extending-templates/web-ides#airflow","anchor":"airflow"}]
---

Shows configuring an agent and coder_app to run Apache Airflow with subdomain access (or via the Airflow registry module), including a health check.
