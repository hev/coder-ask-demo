---
id: "about/contributing/frontend#testing"
title: "Frontend"
heading: "Testing"
group: "About"
order: 55
url: "/docs/about/contributing/frontend#testing"
anchor: "testing"
terms: ["testing","describes","three","frontend","types","tests","against","full","coder","instance","integration","unit","react","logic","visual","stories","snapshots","includes","guidance","running","choosing","test","performance","pitfalls","such","expensive","role","based","queries","should","scoped","bash","curl","https","githubusercontent","main","scripts","remote","playwright","workspace"]
hash: "89b86b04ab791303be3f3a1b5d14a2475b0d101fb22d1eacc6606c2ab9d3c521"
mode: "agent-primary"
facts: [{"kind":"code","literal":"bash \u003c(curl -sSL https://raw.githubusercontent.com/coder/coder/main/scripts/remote_playwright.sh) [workspace]","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"user.click(screen.getByRole(\"button\"));","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"const form = screen.getByTestId(\"form\");\nuser.click(within(form).getByRole(\"button\"));","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"login","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"scripts/remote_playwright.sh","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"coder/coder","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"pnpm run playwright:test","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"play","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"ByRole","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"screen","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"within","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"screen.getByRole(\"button\")","chunkId":"about/contributing/frontend#testing"},{"kind":"code","literal":"within(form).getByRole(\"button\")","chunkId":"about/contributing/frontend#testing"},{"kind":"value","literal":"issuecomment-625172052","chunkId":"about/contributing/frontend#testing"},{"kind":"value","literal":"playwright.dev","chunkId":"about/contributing/frontend#testing"},{"kind":"value","literal":"www.chromatic.com","chunkId":"about/contributing/frontend#testing"},{"kind":"value","literal":"stackoverflow.com","chunkId":"about/contributing/frontend#testing"},{"kind":"value","literal":"github.com","chunkId":"about/contributing/frontend#testing"}]
sources: [{"chunkId":"about/contributing/frontend#testing","url":"/docs/about/contributing/frontend#testing","anchor":"testing"}]
---

Describes the three frontend testing types: end-to-end tests against a full Coder instance, integration/unit tests for non-React logic, and visual testing with stories and snapshots. Includes guidance on running tests, choosing what to test, and performance pitfalls such as expensive role-based queries that should be scoped.
