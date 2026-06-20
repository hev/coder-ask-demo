---
id: "admin/integrations/dx-data-cloud#extract-your-coder-user-list"
title: "DX Data Cloud"
heading: "Extract Your Coder User List"
group: "Administration"
order: 179
url: "/docs/admin/integrations/dx-data-cloud#extract-your-coder-user-list"
anchor: "extract-your-coder-user-list"
terms: ["extract","coder","user","list","explains","users","optionally","converted","identity","provider","existing","integration","also","surfacing","active","within","curl","http","server","8080","accept","application","json","session","token","keys","unique","cols","organization","already","uses","find","directly","export","file","visit","documentation","more","options","apikey"]
hash: "1ac7f28025c975d452cdb18b35d766c99582db84f3d7b566b2321e29f118b59f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder users list \u003e users.csv","chunkId":"admin/integrations/dx-data-cloud#extract-your-coder-user-list"},{"kind":"code","literal":"curl -X GET http://coder-server:8080/api/v2/users \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"admin/integrations/dx-data-cloud#extract-your-coder-user-list"},{"kind":"code","literal":"curl -X GET http://coder-server:8080/api/v2/users \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY' | \\\n  jq -r '.users | (map(keys) | add | unique) as $cols | $cols, (.[] | [.[$cols[]]] | @csv)' \u003e users.csv","chunkId":"admin/integrations/dx-data-cloud#extract-your-coder-user-list"},{"kind":"code","literal":"users list","chunkId":"admin/integrations/dx-data-cloud#extract-your-coder-user-list"},{"kind":"code","literal":"jq","chunkId":"admin/integrations/dx-data-cloud#extract-your-coder-user-list"}]
sources: [{"chunkId":"admin/integrations/dx-data-cloud#extract-your-coder-user-list","url":"/docs/admin/integrations/dx-data-cloud#extract-your-coder-user-list","anchor":"extract-your-coder-user-list"}]
---

Explains how to extract the list of Coder users for DX via the Coder CLI, the Coder API (optionally converted to CSV), or your identity provider, with an existing Coder-DX integration also surfacing active users within DX.
