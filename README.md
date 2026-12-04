# claude-container

A web application wrapped around the Claude Code CLI. Colleagues sign in, open a shared project and work in Claude Code
sessions from the browser: each session in a terminal and in a container of its own.

**Status: design.** The only code so far is the interface, drawn on made-up data in `platform-web/web/`. What is decided
is in [`docs/DECISIONS.md`](docs/DECISIONS.md); the work to do, in order, is in [`docs/WORKLIST.md`](docs/WORKLIST.md).

It is built for the internal use of one company: whoever signs in is a trusted colleague, and the design relies on it.
The members of a project share its files, skills, MCP servers and plugins, with no approval step between them.

## What it does

- **Sign-in** with Google, Microsoft Entra or both, each behind a flag. The email address is the user.
- **Projects.** A project is a space with checkouts and sessions in its folders, shared with other people. Files go up
  and down from the browser, where PDF, Markdown with its Mermaid diagrams, HTML, Word, Excel and PowerPoint files
  also open, and any text file with its syntax in colour; repositories from GitHub and Azure DevOps can be checked
  out into it.
- **Sessions.** Started, named, listed, stopped and resumed; shown in a terminal in the browser, and reachable through
  Claude Code's Remote Control.
- **Claude accounts.** A user logs in to Claude once per account, in one place, and picks the account when starting a
  session.
- **Around a session.** Its running tasks and processes, which can be killed; its MCP servers and plugins; weekly usage
  and context size; the CPU, memory and disk caps and how much of them is used.
- **Archiving.** A session whose chat has not changed for 15 days is archived, after a reminder, and can be resumed.

## How it works

- The Claude Code CLI runs unmodified, as background sessions, in one container per session. Nothing a session needs
  lives in the container: checkouts, chats and scratch data are on volumes, so a restart loses nothing.
- The web application keeps no list of sessions and has no database. It asks the container runtime for the containers
  and each container for its session; the volumes and their metadata are the only record.
- Containers and volumes go through providers: Kubernetes, Docker and Podman for the containers; plain directories, or
  LVM volumes through LINSTOR, for the storage.
- Credentials belong to the user, never to a project. A small FUSE server inside each session container builds Claude
  Code's credentials file on every read, from the user's Claude login and that project's MCP sign-ins, and splits every
  write back to where each part belongs.
- Git authentication happens inside the session, with Git Credential Manager and the user's own accounts.

## Stack

Go for the two commands, the web application and the FUSE server. Vite, React, Tailwind and TanStack Query and Router
for the frontend, its client generated from an OpenAPI contract, its build embedded in the web application. k3s for the
cluster.

## Licence

Copyright (C) 2026 Daniele Salvatore Albano

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public
License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later
version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied
warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more
details.

You should have received a copy of the GNU Affero General Public License along with this program. If not, see
<https://www.gnu.org/licenses/>.

The licence identifier is `AGPL-3.0-or-later`; the text of version 3 is in [`LICENSE`](LICENSE).
