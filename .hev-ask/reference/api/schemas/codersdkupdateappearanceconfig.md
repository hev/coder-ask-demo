---
id: "reference/api/schemas#codersdkupdateappearanceconfig"
title: "Schemas"
heading: "codersdk.UpdateAppearanceConfig"
group: "Reference"
order: 1742
url: "/docs/reference/api/schemas#codersdkupdateappearanceconfig"
anchor: "codersdkupdateappearanceconfig"
terms: ["codersdk","updateappearanceconfig","configuration","block","update","appearance","settings","coder","public","announcement","banners","background","color","string","enabled","true","message","application","name","logo","service","banner","bannerconfig","announcementbanners","backgroundcolor","applicationname","logourl","servicebanner","properties","type","required","restrictions","description","array","false","deprecated","been","replaced"]
hash: "977db4be09a4ce1a9731a456fe5861c0cf00d08890fe8b47647cef163ce9d90c"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"announcement_banners\": [\n    {\n      \"background_color\": \"string\",\n      \"enabled\": true,\n      \"message\": \"string\"\n    }\n  ],\n  \"application_name\": \"string\",\n  \"logo_url\": \"string\",\n  \"service_banner\": {\n    \"background_color\": \"string\",\n    \"enabled\": true,\n    \"message\": \"string\"\n  }\n}","chunkId":"reference/api/schemas#codersdkupdateappearanceconfig"},{"kind":"code","literal":"announcement_banners","chunkId":"reference/api/schemas#codersdkupdateappearanceconfig"},{"kind":"code","literal":"application_name","chunkId":"reference/api/schemas#codersdkupdateappearanceconfig"},{"kind":"code","literal":"logo_url","chunkId":"reference/api/schemas#codersdkupdateappearanceconfig"},{"kind":"code","literal":"service_banner","chunkId":"reference/api/schemas#codersdkupdateappearanceconfig"},{"kind":"value","literal":"codersdk.UpdateAppearanceConfig","chunkId":"reference/api/schemas#codersdkupdateappearanceconfig"},{"kind":"value","literal":"codersdk.BannerConfig","chunkId":"reference/api/schemas#codersdkupdateappearanceconfig"}]
sources: [{"chunkId":"reference/api/schemas#codersdkupdateappearanceconfig","url":"/docs/reference/api/schemas#codersdkupdateappearanceconfig","anchor":"codersdkupdateappearanceconfig"}]
---

Configuration block for update appearance settings in the Coder SDK / public API.
