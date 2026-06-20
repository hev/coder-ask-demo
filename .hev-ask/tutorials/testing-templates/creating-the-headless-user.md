---
id: "tutorials/testing-templates#creating-the-headless-user"
title: "Test Templates Through CI/CD"
heading: "Creating the headless user"
group: "Tutorials"
order: 2707
url: "/docs/tutorials/testing-templates#creating-the-headless-user"
anchor: "creating-the-headless-user"
terms: ["creating","headless","user","explains","interactive","account","manage","templates","service","premium","deployments","regular","authenticated","open","source","generating","long","lived","token","stored","secret","noting","none","login","type","deprecated","coder","users","create","username","machine","tokens","lifetime","8760h","copy","store","environment","name","session","email"]
hash: "d612860625df8a18a3e332922177b7739a3d6eef07cb7186a55319ed8fc6a057"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder users create \\\n  --username machine-user \\\n  --service-account\n\ncoder tokens create --user machine-user --lifetime 8760h\n# Copy the token and store it in a secret in your CI environment with the name `CODER_SESSION_TOKEN`","chunkId":"tutorials/testing-templates#creating-the-headless-user"},{"kind":"code","literal":"coder users create \\\n  --username machine-user \\\n  --email machine-user@example.com \\\n  --login-type password\n\ncoder tokens create --user machine-user --lifetime 8760h\n# Copy the token and store it in a secret in your CI environment with the name `CODER_SESSION_TOKEN`","chunkId":"tutorials/testing-templates#creating-the-headless-user"},{"kind":"code","literal":"--login-type none","chunkId":"tutorials/testing-templates#creating-the-headless-user"},{"kind":"value","literal":"coder.com","chunkId":"tutorials/testing-templates#creating-the-headless-user"}]
sources: [{"chunkId":"tutorials/testing-templates#creating-the-headless-user","url":"/docs/tutorials/testing-templates#creating-the-headless-user","anchor":"creating-the-headless-user"}]
---

Explains creating the non-interactive CI account used to manage templates: a service account for Premium deployments or a regular authenticated user for open-source, then generating a long-lived token stored as a CI secret, noting that none login type is deprecated.
