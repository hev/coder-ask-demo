---
id: "admin/infrastructure/validated-architectures/1k-users#footnotes-for-aws-instance-types"
title: "Up to 1,000 Users"
heading: "Footnotes for AWS instance types"
group: "Administration"
order: 134
url: "/docs/admin/infrastructure/validated-architectures/1k-users#footnotes-for-aws-instance-types"
anchor: "footnotes-for-aws-instance-types"
terms: ["footnotes","instance","types","notes","user","architecture","production","deployments","should","burstable","rather","ones","degrade","significantly","once","credits","exhausted","recommend","such","instead","instances","experience","significant","performance","degradation","leading","poor","under","sustained","load"]
hash: "52cc68c86e4253af6c7350c707a8df98491f7ddc73ef7c4159195cd6cf904b3b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"m5","chunkId":"admin/infrastructure/validated-architectures/1k-users#footnotes-for-aws-instance-types"},{"kind":"code","literal":"c5","chunkId":"admin/infrastructure/validated-architectures/1k-users#footnotes-for-aws-instance-types"},{"kind":"code","literal":"t3","chunkId":"admin/infrastructure/validated-architectures/1k-users#footnotes-for-aws-instance-types"}]
sources: [{"chunkId":"admin/infrastructure/validated-architectures/1k-users#footnotes-for-aws-instance-types","url":"/docs/admin/infrastructure/validated-architectures/1k-users#footnotes-for-aws-instance-types","anchor":"footnotes-for-aws-instance-types"}]
---

Notes for the 1,000-user architecture that production deployments should use non-burstable AWS instance types rather than burstable ones, which can degrade significantly once CPU credits are exhausted.
