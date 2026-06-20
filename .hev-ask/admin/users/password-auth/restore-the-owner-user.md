---
id: "admin/users/password-auth#restore-the-owner-user"
title: "Password Authentication"
heading: "Restore the Owner user"
group: "Administration"
order: 649
url: "/docs/admin/users/password-auth#restore-the-owner-user"
anchor: "restore-the-owner-user"
terms: ["restore","owner","user","describes","restoring","removed","locked","admin","account","create","command","must","machine","running","coder","server","exec","kubernetes","remove","forget","password","usercommand","important","same","means","kubectl"]
hash: "bcf1c9dd51000055107ec1cf5343f25d9372fee501f813973f55093e5ef8f341"
mode: "agent-primary"
facts: [{"kind":"code","literal":"Owner","chunkId":"admin/users/password-auth#restore-the-owner-user"},{"kind":"code","literal":"coder server create-admin-user","chunkId":"admin/users/password-auth#restore-the-owner-user"},{"kind":"value","literal":"kubernetes.io","chunkId":"admin/users/password-auth#restore-the-owner-user"}]
sources: [{"chunkId":"admin/users/password-auth#restore-the-owner-user","url":"/docs/admin/users/password-auth#restore-the-owner-user","anchor":"restore-the-owner-user"}]
---

Describes restoring a removed or locked-out admin account with the create-admin-user command, which must be run on the machine running the Coder server (using exec into the pod on Kubernetes).
