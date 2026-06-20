---
id: "install/upgrade-best-practices#recovering-from-failed-database-migrations"
title: "Upgrading Best Practices"
heading: "Recovering from failed database migrations"
group: "Install"
order: 1104
url: "/docs/install/upgrade-best-practices#recovering-from-failed-database-migrations"
anchor: "recovering-from-failed-database-migrations"
terms: ["recovering","failed","database","migrations","provides","recovery","steps","upgrade","stuck","restart","loop","locks","scale","zero","terminate","lingering","connections","last","resort","inspect","schema","state","confirm","deployment","image","version","matches","resume","cautions","contact","support","before","running","destructive","commands","kubectl","coder","replicas","select","backend"]
hash: "743aa37c9e9456463e0807ab56f8755ac30551c4bc3cc93d69aca8ee83ac72f3"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl scale deployment coder --replicas=0","chunkId":"install/upgrade-best-practices#recovering-from-failed-database-migrations"},{"kind":"code","literal":"SELECT pg_terminate_backend(pid)\n   FROM pg_stat_activity\n   WHERE datname = 'coder'\n   AND pid \u003c\u003e pg_backend_pid();","chunkId":"install/upgrade-best-practices#recovering-from-failed-database-migrations"},{"kind":"code","literal":"SELECT * FROM schema_migrations;","chunkId":"install/upgrade-best-practices#recovering-from-failed-database-migrations"},{"kind":"code","literal":"dirty","chunkId":"install/upgrade-best-practices#recovering-from-failed-database-migrations"},{"kind":"code","literal":"schema_migrations","chunkId":"install/upgrade-best-practices#recovering-from-failed-database-migrations"},{"kind":"value","literal":"github.com","chunkId":"install/upgrade-best-practices#recovering-from-failed-database-migrations"}]
sources: [{"chunkId":"install/upgrade-best-practices#recovering-from-failed-database-migrations","url":"/docs/install/upgrade-best-practices#recovering-from-failed-database-migrations","anchor":"recovering-from-failed-database-migrations"}]
---

Provides recovery steps for an upgrade stuck in a restart loop due to database locks: scale to zero, terminate lingering database connections as a last resort, inspect the schema migrations state, confirm the deployment image version matches that state, and resume the upgrade. It cautions to contact support before running destructive database commands.
