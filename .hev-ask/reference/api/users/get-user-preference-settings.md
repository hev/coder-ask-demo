---
id: "reference/api/users#get-user-preference-settings"
title: "Users"
heading: "Get user preference settings"
group: "Reference"
order: 1982
url: "/docs/reference/api/users#get-user-preference-settings"
anchor: "get-user-preference-settings"
terms: ["user","preference","settings","returns","example","request","curl","http","coder","server","8080","users","preferences","accept","application","json","session","token","agent","chat","send","shortcut","enter","code","diff","display","mode","auto","shell","tool","task","notification","alert","dismissed","true","thinking","section","tools","ietf","codersdk"]
hash: "9b0fcd71f3937afb9457ecab8218d18430d39b881327ecff9f1fd8839a0ae56d"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/preferences \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-user-preference-settings"},{"kind":"code","literal":"{\n  \"agent_chat_send_shortcut\": \"enter\",\n  \"code_diff_display_mode\": \"auto\",\n  \"shell_tool_display_mode\": \"auto\",\n  \"task_notification_alert_dismissed\": true,\n  \"thinking_display_mode\": \"auto\"\n}","chunkId":"reference/api/users#get-user-preference-settings"},{"kind":"code","literal":"GET /api/v2/users/{user}/preferences","chunkId":"reference/api/users#get-user-preference-settings"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-user-preference-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-user-preference-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-user-preference-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-user-preference-settings"},{"kind":"value","literal":"codersdk.UserPreferenceSettings","chunkId":"reference/api/users#get-user-preference-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-user-preference-settings"}]
sources: [{"chunkId":"reference/api/users#get-user-preference-settings","url":"/docs/reference/api/users#get-user-preference-settings","anchor":"get-user-preference-settings"}]
---

Returns a user's preference settings.
