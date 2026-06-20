---
id: "reference/api/users#get-user-appearance-settings"
title: "Users"
heading: "Get user appearance settings"
group: "Reference"
order: 1978
url: "/docs/reference/api/users#get-user-appearance-settings"
anchor: "get-user-appearance-settings"
terms: ["user","appearance","settings","returns","such","theme","example","request","curl","http","coder","server","8080","users","accept","application","json","session","token","terminal","font","dark","string","light","mode","preference","section","tools","ietf","codersdk","userappearancesettings","code","samples","apikey","parameters","name","type","required","description","path"]
hash: "e70fd76975c83087df1d05a73b8162dbf126814c00af77e4ad0779bd612104d8"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/appearance \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-user-appearance-settings"},{"kind":"code","literal":"{\n  \"terminal_font\": \"\",\n  \"theme_dark\": \"string\",\n  \"theme_light\": \"string\",\n  \"theme_mode\": \"\",\n  \"theme_preference\": \"string\"\n}","chunkId":"reference/api/users#get-user-appearance-settings"},{"kind":"code","literal":"GET /api/v2/users/{user}/appearance","chunkId":"reference/api/users#get-user-appearance-settings"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-user-appearance-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-user-appearance-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-user-appearance-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-user-appearance-settings"},{"kind":"value","literal":"codersdk.UserAppearanceSettings","chunkId":"reference/api/users#get-user-appearance-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-user-appearance-settings"}]
sources: [{"chunkId":"reference/api/users#get-user-appearance-settings","url":"/docs/reference/api/users#get-user-appearance-settings","anchor":"get-user-appearance-settings"}]
---

Returns a user's appearance settings, such as theme.
