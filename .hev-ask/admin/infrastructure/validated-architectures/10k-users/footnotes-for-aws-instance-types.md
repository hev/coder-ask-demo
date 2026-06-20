---
id: "admin/infrastructure/validated-architectures/10k-users#footnotes-for-aws-instance-types"
title: "Up to 10,000 Users"
heading: "Footnotes for AWS instance types"
group: "Administration"
order: 131
url: "/docs/admin/infrastructure/validated-architectures/10k-users#footnotes-for-aws-instance-types"
anchor: "footnotes-for-aws-instance-types"
terms: ["footnotes","instance","types","notes","user","architecture","production","deployments","should","burstable","rather","ones","degrade","significantly","once","credits","exhausted","recommend","such","instead","instances","experience","significant","performance","degradation","leading","poor","under","sustained","load"]
hash: "a92a2fd7372ce7689ff742e29af12445bb816677df8027f95d6d4015e6c9d7cd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"m5","chunkId":"admin/infrastructure/validated-architectures/10k-users#footnotes-for-aws-instance-types"},{"kind":"code","literal":"c5","chunkId":"admin/infrastructure/validated-architectures/10k-users#footnotes-for-aws-instance-types"},{"kind":"code","literal":"t3","chunkId":"admin/infrastructure/validated-architectures/10k-users#footnotes-for-aws-instance-types"}]
sources: [{"chunkId":"admin/infrastructure/validated-architectures/10k-users#footnotes-for-aws-instance-types","url":"/docs/admin/infrastructure/validated-architectures/10k-users#footnotes-for-aws-instance-types","anchor":"footnotes-for-aws-instance-types"}]
---

Notes for the 10,000-user architecture that production deployments should use non-burstable AWS instance types rather than burstable ones, which can degrade significantly once CPU credits are exhausted.
