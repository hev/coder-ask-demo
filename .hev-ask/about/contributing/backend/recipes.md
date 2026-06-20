---
id: "about/contributing/backend#recipes"
title: "Backend"
heading: "Recipes"
group: "About"
order: 34
url: "/docs/about/contributing/backend#recipes"
anchor: "recipes"
terms: ["recipes","gives","practical","adding","database","migrations","fixtures","describing","managed","paired","down","files","difference","between","partial","full","dumps","test","create","name","while","desensitizing","sensitive","data","coderd","migration","home","coder","000070","fixture","testdata","mkdir","dump","postgres","localhost","inserts","000069","migrate","make","000022"]
hash: "32e9d8ba85f6663ff29aaaf3ccf65aa41d89211fae3410cb71580effcab414e2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"./coderd/database/migrations/create_migration.sh my name\n/home/coder/src/coder/coderd/database/migrations/000070_my_name.up.sql\n/home/coder/src/coder/coderd/database/migrations/000070_my_name.down.sql","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"./coderd/database/migrations/create_fixture.sh my fixture\n/home/coder/src/coder/coderd/database/migrations/testdata/fixtures/000070_my_fixture.up.sql","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"mkdir -p coderd/database/migrations/testdata/full_dumps/v0.12.2 \u0026\u0026 cd $_\npg_dump \"postgres://coder@localhost:...\" -a --inserts \u003e000069_dump_v0.12.2.up.sql","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"git ls-files v0.12.2 -- coderd/database/migrations/*.up.sql","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"migrate","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":".up.sql","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":".down.sql","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"make gen","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"migrations/testdata/fixtures","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"migrations/testdata/full_dumps","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"000022","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"000024_example.up.sql","chunkId":"about/contributing/backend#recipes"},{"kind":"code","literal":"000069","chunkId":"about/contributing/backend#recipes"},{"kind":"value","literal":"github.com","chunkId":"about/contributing/backend#recipes"},{"kind":"value","literal":"v2.34.3","chunkId":"about/contributing/backend#recipes"},{"kind":"value","literal":"up.sql","chunkId":"about/contributing/backend#recipes"},{"kind":"value","literal":"e.g","chunkId":"about/contributing/backend#recipes"}]
sources: [{"chunkId":"about/contributing/backend#recipes","url":"/docs/about/contributing/backend#recipes","anchor":"recipes"}]
---

Gives practical recipes for adding database migrations and fixtures, describing how migrations are managed and paired up/down files, the difference between partial fixtures and full database dumps used to test migrations, and how to create and name them while desensitizing sensitive data.
