---
id: "user-guides/desktop#administrator-configuration"
title: "Coder Desktop"
heading: "Administrator Configuration"
group: "User Guides"
order: 2713
url: "/docs/user-guides/desktop#administrator-configuration"
anchor: "administrator-configuration"
terms: ["administrator","configuration","explains","organizations","managing","coder","desktop","configure","through","group","policy","primarily","disable","built","auto","updater","macos","windows","lock","devices","update","channel","settings","enforced","machine","level","only","user","defaults","write","disableupdater","bool","true","item","path","hklm","software","force","itemproperty","name"]
hash: "5b5c379935880367c13ed7896e47470d0d065dbb0b0055d92b2a09a35ba1d2f8"
mode: "agent-primary"
facts: [{"kind":"code","literal":"defaults write com.coder.Coder-Desktop disableUpdater -bool true","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"New-Item -Path \"HKLM:\\SOFTWARE\\Coder Desktop\\App\" -Force\nNew-ItemProperty -Path \"HKLM:\\SOFTWARE\\Coder Desktop\\App\" -Name \"Updater:Enable\" -Value 0 -PropertyType DWord -Force","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"disableUpdater","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"true","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"defaults","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"Updater:Enable","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"HKEY_LOCAL_MACHINE\\SOFTWARE\\Coder Desktop\\App","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"Updater:ForcedChannel","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"stable","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"HKLM","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"code","literal":"HKCU","chunkId":"user-guides/desktop#administrator-configuration"},{"kind":"value","literal":"e.g","chunkId":"user-guides/desktop#administrator-configuration"}]
sources: [{"chunkId":"user-guides/desktop#administrator-configuration","url":"/docs/user-guides/desktop#administrator-configuration","anchor":"administrator-configuration"}]
---

Explains how organizations managing Coder Desktop can configure it through MDM or group policy, primarily to disable the built-in auto-updater on macOS and Windows and lock devices to an update channel. Updater settings are enforced at the machine level only, not per user.
