# Worklist

The work still to do, in order. A finished item is DELETED: what it settled lives in `docs/DECISIONS.md`, whose entries
the numbers in brackets name. Plans are dormant (1.7): an item is the guideline of its work. The order is PROPOSED, not
ruled: the runtimes of one server first (Docker, Podman, plain directories), the cluster after, since no cluster exists
yet (7.5).

## Rulings needed

| Entry | Needed before |
|---|---|
| 7.11, 7.15 the screens, redrawn in the ruled look on the interface artifact | item 6 |
| 2.5 how the record of weekly usage and Fable usage is kept fresh | item 10 |
| 5.21 how a session runs containers of its own, which decides the runtime of a session | item 2 |
| 5.19 the CLI's own update: the tests against a newer version, where the versions are kept | item 5 |
| 5.20 how the ports of a session are reached, web servers and other connections | item 10 |

## Work

1. **Foundation.** The Go module with the two commands and their tooling (7.2, 7.13); the OpenAPI contract and its two
   generators (7.12); `platform-web/web/` (7.16), which holds the interface drawn on made-up data (7.17), embedded in
   the web application (1.5, 7.1); the root `Makefile` with the quality gates, its targets listed in
   `.claude/rules/project.md`.
2. **Container providers** (7.3, 5.21): the interface, then the one implementation that serves Docker and Podman.
3. **Storage providers** (7.4): the interface, then `directory-local` with the metadata record of each volume (7.7).
4. **FUSE server and the container's start program** (6.3, 6.4), and the `BROWSER` command (6.7), with tests for every
   "Basis" behaviour of the CLI they rely on; the MCP ones run against a stand-in MCP server that requires a sign-in.
5. **Session image** (7.8): the Claude Code CLI with the settings of 5.2 and 5.12, `gh`, `az`, Git Credential Manager
   (6.7), the MCP plugins and transports, the start program and the FUSE server.
6. **Sign-in and the frame of the interface** (3, 7.11): the two providers behind their flags, the list of allowed
   Google addresses, the pages' common layout.
7. **Projects** (4.1, 4.2, 4.4, 7.7): created with a name and an icon, listed from the volumes, shared.
8. **Accounts** (6.1, 6.2, 5.6, 6.7): the central Claude login, logout and account switch in their own container; the
   sign-ins of the tools (git, `gh`, `az`, `gcloud`).
9. **Sessions** (5.1 to 5.9, 5.13, 5.14, 5.19, 6.5, 6.6): started with an account, a name and Remote Control; listed
   live; shown in the terminal; stopped and resumed; restarted onto a new version when their user decides.
10. **Around a session**: tasks and processes (5.10), MCP servers and plugins (5.11), usage and context figures (2.5),
    caps and space usage (7.6), its ports (5.20).
11. **Around a project**: files and the public address Microsoft's viewer reads an Office file from (4.6), shared
    skills, MCP servers and plugins with each user's sign-in to them (4.3, 6.5, 6.7), repositories (4.7, 3.4), quick
    sessions (4.5), the request for more space (4.8, 7.9).
12. **Archiving** (5.15, 5.16): the daily pass, the reminder and its switch in the user's settings file (7.7), the tab of
    archived sessions.
13. **Kubernetes** (7.3, 7.4, 7.5, 6.4): its container provider, `directory-k8s` and `lvm-k8s`, tested on the k3s that
    Testcontainers starts (7.10); the k3s cluster with LINSTOR, `/dev/fuse` through a device plugin, the AppArmor
    profile, the deployment of the web application.

## Proofs owed

Behaviours the design relies on that no test has shown yet; each is proven in the item named, before that item builds
on it.

| What | Where |
|---|---|
| `claude --bg` together with `--remote-control` (5.8) | item 9, on its first real run; no separate test |
| `claude attach` through exec, shown on several pages at once (5.4) | item 9 |
| two containers refreshing the same account at once (6.3) | item 9 |
| `/usage` in a session rewriting the record of weekly usage (2.5); it needs a real login (1.8) | item 10 |
| the state of a running background session with a real login, `busy`, `waiting` and what it waits for, and its Remote Control session, read from the files of 5.3 | item 9 |
| a completed MCP sign-in through the virtual credentials file, with the stand-in MCP server (6.3, 6.7) | item 4 |
| a token of the user, kept on their volume, reaching an MCP server that authenticates with a token (6.5) | item 4 |
| the `/mcp` panel inside a session calling the `BROWSER` command; an `az` sign-in completed through the pasted address (6.7) | items 4 and 8 |
| two containers of one user using the same tool's sign-in at once (6.7) | item 9 |
| inside the k3s that Testcontainers starts (7.10): `/dev/fuse` from a device plugin, the mount under an AppArmor profile, a LINSTOR volume resized and used from another node, the metadata of 7.7 kept on the volume objects | item 13 |
| a real Claude login through the virtual credentials file (1.8) | DEFERRED by the user |
