---
id: "reference/api/users#update-user-preference-settings"
title: "Users"
heading: "Update user preference settings"
group: "Reference"
order: 1993
url: "/docs/reference/api/users#update-user-preference-settings"
anchor: "update-user-preference-settings"
terms: ["update","user","preference","settings","updates","example","request","curl","http","coder","server","8080","users","preferences","content","type","application","json","accept","session","token","agent","chat","send","shortcut","enter","code","diff","display","mode","auto","shell","tool","task","notification","alert","dismissed","true","thinking","body"]
hash: "58078f158f9fa589280ffbc9707fab9023db3ad4fafd1f99a4cb8850b8519df6"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/users/{user}/preferences \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"code","literal":"{\n  \"agent_chat_send_shortcut\": \"enter\",\n  \"code_diff_display_mode\": \"auto\",\n  \"shell_tool_display_mode\": \"auto\",\n  \"task_notification_alert_dismissed\": true,\n  \"thinking_display_mode\": \"auto\"\n}","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"code","literal":"PUT /api/v2/users/{user}/preferences","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"code","literal":"user","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"code","literal":"body","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"value","literal":"codersdk.UpdateUserPreferenceSettingsRequest","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"value","literal":"codersdk.UserPreferenceSettings","chunkId":"reference/api/users#update-user-preference-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#update-user-preference-settings"}]
sources: [{"chunkId":"reference/api/users#update-user-preference-settings","url":"/docs/reference/api/users#update-user-preference-settings","anchor":"update-user-preference-settings"}]
---

Updates a user's preference settings.
