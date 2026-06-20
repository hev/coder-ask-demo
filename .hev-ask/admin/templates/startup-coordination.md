---
id: "admin/templates/startup-coordination"
title: "Startup Dependencies"
heading: null
group: "Administration"
order: 557
url: "/docs/admin/templates/startup-coordination"
anchor: null
terms: ["introduces","workspace","startup","coordination","experimental","lets","template","authors","declare","dependencies","between","scripts","correct","order","eliminating","race","conditions","making","predictable","would","otherwise","example","needing","repo","cloned","first","coordinate","dependency","management","note","feature","change","without","notice","future","releases","workspaces","start","often","need"]
hash: "30f912ce343bf38c4b36766ac3c9f13cd6de91d515727c993e92365fcfe41e35"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"admin/templates/startup-coordination","url":"/docs/admin/templates/startup-coordination","anchor":null}]
---

Introduces workspace startup coordination (experimental), which lets template authors declare dependencies between startup scripts so they run in the correct order, eliminating race conditions and making startup predictable when scripts would otherwise race (for example an IDE needing the repo cloned first).
