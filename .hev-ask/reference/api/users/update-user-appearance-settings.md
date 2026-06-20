---
id: "reference/api/users#update-user-appearance-settings"
title: "Users"
heading: "Update user appearance settings"
group: "Reference"
order: 1991
url: "/docs/reference/api/users#update-user-appearance-settings"
anchor: "update-user-appearance-settings"
terms: ["update","user","appearance","settings","updates","such","theme","example","request","curl","http","coder","server","8080","users","content","type","application","json","accept","session","token","terminal","font","dark","light","mode","sync","preference","string","body","section","codersdk","updateuserappearancesettingsrequest","tools","ietf","userappearancesettings","code","samples","apikey"]
hash: "fc9aec4bf3c391fc5095c42c950ee37beeb0c6bcbae4c3f35086c5f051dfd3c3"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/users/{user}/appearance \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"code","literal":"{\n  \"terminal_font\": \"\",\n  \"theme_dark\": \"light\",\n  \"theme_light\": \"light\",\n  \"theme_mode\": \"sync\",\n  \"theme_preference\": \"string\"\n}","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"code","literal":"{\n  \"terminal_font\": \"\",\n  \"theme_dark\": \"string\",\n  \"theme_light\": \"string\",\n  \"theme_mode\": \"\",\n  \"theme_preference\": \"string\"\n}","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"code","literal":"PUT /api/v2/users/{user}/appearance","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"code","literal":"user","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"code","literal":"body","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"value","literal":"codersdk.UpdateUserAppearanceSettingsRequest","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"value","literal":"codersdk.UserAppearanceSettings","chunkId":"reference/api/users#update-user-appearance-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#update-user-appearance-settings"}]
sources: [{"chunkId":"reference/api/users#update-user-appearance-settings","url":"/docs/reference/api/users#update-user-appearance-settings","anchor":"update-user-appearance-settings"}]
---

Updates a user's appearance settings, such as theme.
