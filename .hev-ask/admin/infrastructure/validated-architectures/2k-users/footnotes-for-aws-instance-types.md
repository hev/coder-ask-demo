---
id: "admin/infrastructure/validated-architectures/2k-users#footnotes-for-aws-instance-types"
title: "Up to 2,000 Users"
heading: "Footnotes for AWS instance types"
group: "Administration"
order: 137
url: "/docs/admin/infrastructure/validated-architectures/2k-users#footnotes-for-aws-instance-types"
anchor: "footnotes-for-aws-instance-types"
terms: ["footnotes","instance","types","notes","user","architecture","production","deployments","should","burstable","rather","ones","degrade","significantly","once","credits","exhausted","recommend","such","instead","instances","experience","significant","performance","degradation","leading","poor","under","sustained","load"]
hash: "9bc5fca334f2aef2c9eacb1a91aed5dcd7d7cb5c01ac87073abe50ff10a7694e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"m5","chunkId":"admin/infrastructure/validated-architectures/2k-users#footnotes-for-aws-instance-types"},{"kind":"code","literal":"c5","chunkId":"admin/infrastructure/validated-architectures/2k-users#footnotes-for-aws-instance-types"},{"kind":"code","literal":"t3","chunkId":"admin/infrastructure/validated-architectures/2k-users#footnotes-for-aws-instance-types"}]
sources: [{"chunkId":"admin/infrastructure/validated-architectures/2k-users#footnotes-for-aws-instance-types","url":"/docs/admin/infrastructure/validated-architectures/2k-users#footnotes-for-aws-instance-types","anchor":"footnotes-for-aws-instance-types"}]
---

Notes for the 2,000-user architecture that production deployments should use non-burstable AWS instance types rather than burstable ones, which can degrade significantly once CPU credits are exhausted.
