---
id: "admin/infrastructure/validated-architectures/3k-users#footnotes-for-aws-instance-types"
title: "Up to 3,000 Users"
heading: "Footnotes for AWS instance types"
group: "Administration"
order: 140
url: "/docs/admin/infrastructure/validated-architectures/3k-users#footnotes-for-aws-instance-types"
anchor: "footnotes-for-aws-instance-types"
terms: ["footnotes","instance","types","notes","user","architecture","production","deployments","should","burstable","rather","ones","degrade","significantly","once","credits","exhausted","recommend","such","instead","instances","experience","significant","performance","degradation","leading","poor","under","sustained","load"]
hash: "3948e6e22023b3c86ed0bc8a2ebc27e9d187da671d4e514a06e8f6e751e92f20"
mode: "agent-primary"
facts: [{"kind":"code","literal":"m5","chunkId":"admin/infrastructure/validated-architectures/3k-users#footnotes-for-aws-instance-types"},{"kind":"code","literal":"c5","chunkId":"admin/infrastructure/validated-architectures/3k-users#footnotes-for-aws-instance-types"},{"kind":"code","literal":"t3","chunkId":"admin/infrastructure/validated-architectures/3k-users#footnotes-for-aws-instance-types"}]
sources: [{"chunkId":"admin/infrastructure/validated-architectures/3k-users#footnotes-for-aws-instance-types","url":"/docs/admin/infrastructure/validated-architectures/3k-users#footnotes-for-aws-instance-types","anchor":"footnotes-for-aws-instance-types"}]
---

Notes for the 3,000-user architecture that production deployments should use non-burstable AWS instance types rather than burstable ones, which can degrade significantly once CPU credits are exhausted.
