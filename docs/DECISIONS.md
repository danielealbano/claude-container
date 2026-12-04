# Decisions

The live log of what is decided for this project. A ruling goes in when the user makes it, compact but complete, and
replaces what it overrides. Words in quotes are the user's. An entry is DECIDED unless it starts with a tag:

- **OPEN**: the user has not ruled.
- **READING**: how the user's words were read and applied; not confirmed by the user.
- **PROPOSED**: proposed to the user and not objected to; not explicitly confirmed.
- **DEFERRED**: postponed by the user.

"Basis" lines record what was tested on 2026-12-03 with Claude Code 2.1.335, Docker 29.9.2 and Podman 4.9.3. Unless a
source is named, that behaviour is observed, not promised by any documentation, and is tested again on every Claude
Code version the session image ships.

## 1. Working policy

- **1.1 The product is internal.** A service for the company, never resold: employees use their company Claude accounts
  for company work.
- **1.2 Experience first.** "this is an internal project which will be accessed only by internal authorized people": the
  user experience MUST NOT be complicated. No step, approval or restriction is added to protect members from each
  other.
- **1.3 Working documents.** This file, `docs/WORKLIST.md` (the work still to do, in order) and `README.md`, which
  presents the project to whoever opens the repository.
- **1.4 Rule files.** `agent.md` and `go.md` came with the import and apply as they are; `development_pipeline.md` came
  with it too (1.7). `project.md` is rewritten for this project, `react.md` is imported unchanged from the reference
  repository (1.5), `typescript.md` is written from that repository's configuration and code, `design_system.md` holds
  the rules of the look (7.11).
- **1.5 Reference repository.** A private repository of the user's, read-only; this repository being public (1.6),
  neither its name nor its path is written here. Its web frontend shows the stack, packaging and file organisation to
  follow, its Go server the tooling (7.13), and its mailer package is the mail code to reuse (4.8).
- **1.6 Git.** A public repository in the user's GitHub account, `danielealbano/claude-container`. Work is committed and
  pushed on `main`: no branches "at the moment".
- **1.7 No plans "for now".** `development_pipeline.md` is dormant: the worklist item is the guideline of its work. Plans
  come "later".
- **1.8 DEFERRED: test with a real Claude login.** A successful token refresh, Remote Control and a completed MCP
  sign-in have not gone through the virtual credentials file (6.3), every test having used a made-up login. "not now,
  later".
- **1.9 Licence.** AGPL 3.0 or later (`AGPL-3.0-or-later`); the copyright holder is Daniele Salvatore Albano. `LICENSE`
  holds the text of version 3; the README carries the copyright line and the licence's standard notice, which says "or
  (at your option) any later version"; a package file that asks for a licence names `AGPL-3.0-or-later`. Source files
  carry no licence header (`agent.md`: no comments). Whatever is copied in from the reference repository (1.5) is
  published under this licence.

## 2. Product

- **2.1 What it is.** A web application wrapped around the Claude Code CLI: a signed-in user lists, starts, stops and
  opens Claude Code sessions, each shown in a terminal in the browser.
- **2.2 Position towards Anthropic's terms.** The CLI binary runs unmodified, no built-in sign-in method is restricted,
  usage is never paid for or relayed on the users' behalf, and it does not run inside a product or service of ours.
- **2.3 Anthropic's self-hosted environments are not used.**
- **2.4 Claude plans.** Company Team accounts or individual Ultra subscriptions.
- **2.5 Usage and context figures.** Weekly usage, Fable usage included, and the context size in use are read from the
  CLI's own state files, NEVER from Claude.ai APIs. A figure that cannot be read shows a dash; reading NEVER fails
  anything.
  - READING: the context size in use is read from the end of the chat file (5.18): the last reply that is not a
    subagent's carries the token counts of its request, and the sum of `input_tokens`, `cache_read_input_tokens` and
    `cache_creation_input_tokens` is the context in use. Basis: the CLI's status line page
    (`code.claude.com/docs/en/statusline`, read on 2026-12-04) gives the same sum as the "tokens currently in the
    context window"; 190 of the 200 chat files of 5.18 hold such a reply, the other 10 no reply at all. The size of the
    model's window, which a percentage needs, is not in the chat file but in the CLI's cached list of models
    (`cache/model-catalog/` in the Claude home, `max_input_tokens` per model): the model of the last reply was found
    there, with one size, for 58 of 58 chats. The `tokens` of `jobs/<id>/state.json` (5.3) is another figure: it
    matched the chat file in none of 5 sessions.
  - READING: weekly usage and Fable usage are read from the record `cachedUsageUtilization` of the CLI's user config
    (`.claude.json` in the Claude home): when it was fetched, for which account, the share of the week used (`limits`,
    kind `weekly_all`) and the share per model (kind `weekly_scoped`, with the model's name), each with its reset
    time. Basis (the program of Claude Code 2.1.336 read on 2026-12-04, and the file of one PC): the CLI writes the
    record when it asks its own usage address, which `/usage` in a session and a `get_usage` control request do. No
    other file of the Claude home and no line of a chat file holds the figures; those of each reply's headers stay in
    memory and go to a status line command. Ordinary work does not refresh the record: with 25 sessions open on that
    PC it was 7.8 days old.
  - DEFERRED: how the record is kept fresh, since it changes only when the CLI is asked for the usage: "we will
    discuss later".

## 3. Sign-in and identity

- **3.1 Providers.** Google OAuth and Microsoft Entra, each behind a flag: one, the other or both.
- **3.2 The email address is the user.** The same address through both providers is one user.
- **3.3 Who may sign in.** Entra: the company's single tenant, with no list. Google: any Google account, admitted only
  when its address is on a list of allowed addresses. The list is "SOLELY AND ONLY FOR GOOGLE".
- **3.4 Git providers are separate from sign-in providers.** When a git provider needs the authentication of a specific
  sign-in provider, the git provider asks for it, unless that sign-in provider says the user is already authenticated.

## 4. Projects

- **4.1 A project is a space** holding checkouts and sessions, in its root folder or in subfolders.
  - A project has an icon, chosen in the form that creates it: "would be cool to have an icon selector with a search
    bar, somewhat like whatsapp / telegram style but of course with our graphic, style, etc."
    - READING: the icons are the line icons of the interface, not emoji: 180 of them in six groups, found by name
      or by a related word. The icon stands beside the project's name in the list of projects, in the side bar and
      on the project's pages.
- **4.2 Sharing.** "Everyone can share a project with other people, everything inside a shared project is shared."
  Members start sessions in the same folders, in new empty ones or in ones created from repositories. "The project can
  be deleted by any user of the project with a modal that confirms." Who removes a member: "No one at the moment".
  - READING: a member does not leave a project either.
- **4.3 Shared skills, MCP servers and plugins.** They live in the project; every member views, edits and changes them.
  Each session receives them through the CLI's launch flags `--add-dir`, `--mcp-config` and `--plugin-dir`. A member's
  change reaches the others immediately, with no approval; the interface lists a project's plugins, skills and MCP
  servers. A changed MCP server needs the session restarted. That a member can make commands run in other members'
  sessions is wanted and accepted (1.2). Where they are managed: "no clue if they should be manageable per session,
  especially because they are shared per project so they should probably be there and in this tab just have the auth
  for the MCP" (7.18).
  - The form of an MCP server says "if the authentication is oauth (default) or token" (6.5).
  - A plugin is added by the address of its repository; a skill is written in a form with a name, when Claude should
    use it, and its instructions.
- **4.4 Credentials are never at project level.** "There is no shared credentials, only shared projects": every
  credential is at user level (6).
- **4.5 Quick sessions.** A project can be marked as the default for quick sessions. "New quick session" starts a
  session in a new folder of it named `quicksession-YYYYMMDDHHMMSS`.
- **4.6 Files** can be uploaded to and downloaded from a project and its containers. "we must support multiple files
  (and folder if supported by the browser)". "There must also be an easy way to open files": "pdfs, markdown, html
  pages, excel and word files and PowerPoint", opened "properly, the last three would be great to open them via the
  Microsoft office web somehow".
  - A PDF opens with PDF.js inside the page, the same on phone and desktop. Markdown is rendered in the page, with raw
    HTML left out. An HTML page opens in a sandboxed frame, so that a page written by a session or a colleague cannot
    act as the viewer in the application ("All three").
    - READING: the frame lets the page's own scripts run, with no origin: no storage, no cookies, no reach into the
      application.
  - Word, Excel and PowerPoint files open for viewing, through Office with "a special link that gives public access":
    "viewing is enough for starters". The application can be reached from the internet, which such a link needs:
    "yes, we can make it reachable".
    - READING: the link is an address of that one file that needs no sign-in, long, random and valid a few minutes;
      Microsoft's viewer (`view.officeapps.live.com`) fetches it and draws the file in a sandboxed frame, in the box
      of the files, with a button that opens the viewer in a new tab (7.18). Where the page refuses the frame, a
      notice takes its place and the button remains. Basis: on 2026-12-04 the `op/embed.aspx` form of the viewer
      drew public `.docx`, `.xlsx`, `.pptx`, `.doc`, `.xls` and `.ppt` files inside such a frame, with no Microsoft
      account; no official documentation of the service was found.
    - READING: on made-up data (7.17) the public address is the one of a sample file of this repository.
  - Text files: "The file viewer needs also a viewer for all the files that are ascii or utf8, so the viewer needs to
    be able to read the first 128 / 256 bytes and see if they are ascii or utf8 and if they are must be displayed, we
    need to display the content with colors and everything else, using an editor that is appropriate visually".
    - READING: the first 256 bytes decide. They are text when they are valid UTF-8, which ASCII is, and hold no
      control byte other than tab, line feed, form feed, carriage return and escape; a character cut by the 256th
      byte counts as valid, an empty file as text. A kind known by its name (PDF, Markdown, HTML, Office) keeps its
      own view. A file that is not text has no view: its row downloads it.
    - READING: the editor is CodeMirror 6, read-only: line numbers, a long line wrapped under its own indentation,
      the language taken from the file's name, its syntax in colour where the language is known, plain text
      otherwise. Basis: on 2026-12-04 CodeMirror's home page stated "Mobile Support: Use the platform's native
      selection and editing features on phones", and the README of Monaco, the other candidate, answered "No" to "Is
      the editor supported in mobile browsers or mobile web app frameworks?".
    - Three colours for the syntax, each with a light and a dark value: blue for keywords, green for strings, violet
      for values and types; comments in the faint ink, the rest in the ink: "syntax color ok".
    - A text file too large to show whole shows its first 2 MB, with a line saying so; Download gives the rest:
      "agreed".
  - "Also we must be able to render mermaid inside markdown".
    - READING: a `mermaid` code block of a Markdown file is drawn as a diagram, in the place of the block. A block
      Mermaid cannot read shows a line saying so, and its source.
    - READING: a diagram is held to the rule of an HTML page: Mermaid draws it in a sandboxed frame with no origin,
      and the drawn diagram is shown in a second frame that runs no script. Basis: on 2026-12-04 GitHub listed
      fourteen security advisories for Mermaid, among them two critical script injections through labels (2025), one
      HTML injection and three CSS injections (2026). The cost: every diagram loads Mermaid's whole program, about
      5.7 MB, into its own frame, so a diagram is drawn when it comes near the screen.
    - READING: a diagram takes the colours and the typeface of the interface, light and dark, and keeps its own
      size: one wider than the box scrolls inside it. A kind that tells categories apart by colour (a pie, the
      branches of a git graph) uses tints of the yellow, of the three syntax colours and of the ink.
- **4.7 Repositories** from Azure DevOps and GitHub (personal accounts or organisations) can be checked out into a
  project in advance, behind a flag, authenticated as 6.7 rules.
- **4.8 More space.** A button asks for a space increase and the administrator gets an email, sent with the mail code of
  1.5 (Resend and/or the Outlook mailer).

## 5. Sessions

- **5.1 Background sessions.** A session is a Claude Code background session (`claude --bg`). No tmux.
- **5.2 No worktrees by default** (the CLI setting `worktree.bgIsolation` at `"none"`): an agent creates one only when
  asked.
- **5.3 Discovered live.** Sessions are not tied to the web application, which keeps no list of its own: it finds the
  containers through the container provider (7.3) and reads each session's name, folder and state from the files of
  its Claude home, through exec, NOT through `claude agents`: "I don't really want to use claude agents --json, there
  must be some other file that give the status or report the remote session or something"; "I would very much like to
  avoid having to use claude agents, this stuff will be in a file, no?".
  - The files' format is not promised by the CLI: "That's fine, we need a relaxed parsing and we simply need to always
    run the tests using the version of claude code in the image and see if we can parse the output, if we cannot it
    means we need to fix our code".
    - READING: relaxed means that a key the code does not know is ignored and a field that is missing or of another
      shape gives a dash (2.5), never an error. The tests read files written by the Claude Code of the session image.
  - The files are `jobs/<id>/state.json`, one per background session and kept when its process is gone (name,
    folder, session id, state, what it needs, the path of its chat file), and `sessions/<pid>.json`, one per running
    session (process id, `busy`, `waiting` or `idle`, what it waits for, the Remote Control session). A chat file
    names itself too: its lines carry the folder and, when the session has a name, the name is repeated near its end.
    Basis (2026-12-04): on Claude Code 2.1.336 `claude agents --json` itself opened `jobs/<id>/state.json`,
    `jobs/pins.json`, `sessions/<pid>.json` and `daemon/roster.json` and no chat file, and what it printed (id, folder,
    start time, session id, name, state) is in `state.json`; the background session of the test of 5.14 wrote both
    files and its name into its chat file, and its `sessions/<pid>.json` outlived the removed container; on a PC with
    a real login the Remote Control id in the `sessions/<pid>.json` of an interactive session is the one in its
    claude.ai address. The CLI's agent view page (`code.claude.com/docs/en/agent-view`) calls the files under
    `jobs/<id>/` "not a stable interface" and `claude agents --json` "the supported way to read session state from
    outside Claude Code"; its sessions page calls the format of a chat file "internal to Claude Code".
- **5.4 Terminal.** The web application holds ONE attachment per session (`claude attach <id>` through exec) and fans it
  out to every page showing that session. Basis: a terminal opened through exec is tested on Docker and Podman (7.3);
  `claude attach` through it, shown on several pages at once, is not tested yet.
- **5.5 One container per session.** "there is a container per session AND NOT a container for ALL the sessions in a
  project". Users never share a container. Users share projects, folders and files; sessions are always separate and
  tied to the user's account, login and MCP sign-ins.
  - OPEN: how the web application tells which container runs which session. The files of 5.3 list every session of
    the Claude home (5.14), and the sessions of one user, project and account share that home (6.6);
    `sessions/<pid>.json` names the process and its process namespace (`pidDomain`), which differed between the two
    containers of the test of 5.14.
- **5.6 Claude accounts.** A user has several. Starting a session in a project, the user picks one of them; sessions
  under different accounts may run at the same time in one project.
- **5.7 Names.** A session is named at start (`claude --bg --name`) and renamed with `/rename`. The same name is the
  session's title in claude.ai; `CLAUDE_REMOTE_CONTROL_SESSION_NAME_PREFIX` replaces the container's hostname in
  auto-generated titles (source: the CLI's Remote Control documentation).
- **5.8 Remote Control is essential.** Sessions start with `--remote-control`. Not tested separately: "obviously it
  does".
- **5.9 Restarting Claude Code loses nothing**: checkouts, files, chats and scratch data live on volumes, never in the
  container (6.6).
- **5.10 Running tasks and processes.** The interface shows whether a session has tasks running, since a restart kills
  them. The user can kill a task Claude runs and can list and kill the processes of the session's container, to free a
  stuck session. The processes are listed through exec as a tree under the session's `claude` process and killed
  as the normal user; what is not a separate process is stopped with `/tasks` inside the session or with
  `claude stop <id>` and `claude respawn <id>`. Basis: no file lists a session's tasks one by one; a command Claude runs
  is a child process of that session's `claude` process, and killing it by process id reports the task as failed.
- **5.11 MCP servers and plugins of a session** are shown, and transports and plugins can be added, which means running
  commands inside the container.
- **5.12 Chats** are kept per project and user. The CLI's `jobs/` folder stays in the Claude home. The CLI's cleanup of
  old chats is set to `cleanupPeriodDays: 3650`.
- **5.13 `/logout` typed inside a project session has no effect**, which is fine: logout is central (6.1).
- **5.14 Stopping and resuming.** The user can stop a container willingly and later resume the old session on the same
  project and folder. On every runtime a stop removes the container and keeps the volumes; a resume starts a
  new container on the same volumes and restarts the session (`claude respawn <id>`). Running processes and whatever
  is outside the volumes are lost. Basis: a background session started in one container is listed in a new container
  that mounts the same Claude home and folder, and `claude respawn` restarts it under the same session id.
- **5.15 Archiving.** A session whose chat "hasn't been modified for at least 15 days" is collected and counts as
  archived. A tab lists the archived sessions, read from the session folders with the chats. A reminder goes out "3
  days before", and the user can turn it off. The measure is the modification time of the chat file; archived
  is computed, never stored, and nothing is deleted; the container of an archived session is removed; the
  reminder is an email; the switch turns off the reminder, not the archiving.
- **5.16 The daily pass.** The web application's own daily pass does the collecting and the reminders: through exec
  when a container of the user runs, through a short-lived container on the user's volume otherwise. No job scheduled by
  the container provider.
- **5.17 A terminal beside Claude Code.** A session has "a double logic where you can run command via the terminal (it
  should be a sort of persistent session via an exec)".
  - OPEN: how that shell stays open between two visits of the page; 5.1 rules tmux out for the sessions.
- **5.18 Reading a chat file.** "we need to be smart about the chat session files, they can become REALLY big and we
  probably care only about the last messages (they are jsonl files) so perhaps we should always load the last 64kb of
  data, identify the new line from the start and then read what we need and if we don't find load more previous data,
  appending the part of the previous load that was a partial json at the end of the new load, process it and repeat".
  A last line that does not parse is skipped. The reading goes back 8 MB at most ("we can do 8mb, it's plenty"), then
  the figure is a dash (2.5). The 64 KB block stays: "let's keep this min amount anyway for the sake of being safe".
  Basis: of the 200 chat files last changed on one PC (2026-12-04, Claude Code 2.1.201 to 2.1.335, the largest 910
  MB), 190 hold a reply with token counts; its line starts a median 3.8 KB and at most 172 KB before the end of the
  file, inside the first block in 182 files and inside three blocks in all 190; no file ended with a line that does
  not parse. One line can be larger than a block: 2.2 MB was seen.
- **5.19 New versions of Claude Code.** It "will be necessary to restart claude code from time to time (eg once or
  twice biweekly) because new versions might be released ... the user has to decide of course". Asked whether a new
  version comes with a new session image or through the CLI's own update in the background: "well I would prefer the
  second, we need to update the image to get the newer version of claude code".
  - READING: the CLI updates itself, so that a new version does not wait for a new session image. A session moves to
    it when its user restarts it, NEVER on its own; a restart kills the running tasks (5.10) and loses nothing else
    (5.9). Basis: the CLI's setup page (`code.claude.com/docs/en/setup`, read on 2026-12-04): "Updates download and
    install in the background, then take effect the next time you start Claude Code"; a native installation keeps
    its versions in `~/.local/share/claude/versions/`, the launcher `~/.local/bin/claude` being a link into it.
  - OPEN: the tests of 5.3 run on the Claude Code of the session image, and a CLI that updates itself runs ahead of
    that version.
  - OPEN: where the versions are kept. Under the home folder they are on the user's volume (6.6), which every
    container of the user mounts. The same page: "A running session reads parts of the Claude Code executable from
    disk as it works", and crashes when that file is deleted; the installer deletes old versions, keeping the one
    the launcher points to, "any version a session on the same machine is running" and "the two newest". A container
    does not see the processes of another.
- **5.20 Ports of a session.** "we MUST ABSOLUTELY support the ability to expose local webservers or ports but I am not
  entirely sure of how, I was thinking of using cloudflared (without account) but not sure about the limits (eg not
  sure if there are limits on the number of tunnels)"; "not sure how to deal with non http connections".
  - OPEN: how, for web servers and for the other connections.
  - Of the web application relaying the ports itself, each web server under its own address of a wildcard domain:
    "We would have to request acme certificates, we can do it but it's annoying, we would have to use a combination
    of lets encrypt and gts (google trust services) as fallback".
  - Basis (read on 2026-12-04): Cloudflare's Quick Tunnels page
    (`developers.cloudflare.com/tunnel/get-started/quick-tunnels`) calls the tunnels made without an account "for
    testing and development", with "no uptime guarantee", "up to 200 in-flight requests" each, no Server-Sent Events
    and a hostname that "changes each time", open to "Anyone with the URL" unless `--allowed-mail` asks the visitor
    for a one-time PIN; it names no limit on their number. Its Arbitrary TCP page asks for a Cloudflare account, a
    site on Cloudflare and `cloudflared` "on the host and client machines".
  - Basis (read on 2026-12-04): Let's Encrypt issues a wildcard certificate through the DNS challenge alone, which a
    CNAME record can delegate to another zone (its challenge types page). Google Trust Services issues one through
    the DNS challenge too, at no charge, to an ACME account bound to a Google Cloud project by a key (its Public CA
    pages). CertMagic, a Go library, takes several issuers, "tried in turn until one succeeds" (its source).
- **5.21 Containers inside a session.** "we use a lot testcontainer with claude for development BUT if claude runs
  inside a container we cannot run it"; "I wonder if the solution is to use microvm perhaphs or something like that
  but then what if we have 50 or 100 sessions? The server I would use is beefy (384gb of ram".
  - OPEN: how a session runs containers of its own.
  - Basis (read on 2026-12-04): Testcontainers "requires a Docker-API compatible container runtime" and, inside a
    container, takes the host's Docker socket or a Docker inside that container (its Go documentation); its `k3s`
    module (7.10) starts a privileged container (its source). Docker's rootless page: "`--privileged` is required"
    for a rootless Docker inside a container. Sysbox (its README) runs Docker inside a container with no privilege
    and no virtual machine, and "does not (yet) provide the same level of isolation as VM-based alternatives". Kata
    Containers (its installation page and its Docker-in-Docker guide) runs each pod in a virtual machine, needs
    `/dev/kvm`, installs on k3s and under Docker 26 or later, and a Docker inside it needs its image store off the
    file system shared with the host. gVisor (its Docker tutorial) runs a Docker whose containers publish no port
    unless they use the host's network. Docker Hub (its usage page) gives 100 pulls per 6 hours to one address that
    is not signed in.
  - Basis (one PC, 2026-12-04): 29 `claude` processes held a median 219 MB of memory each, 572 MB at most.
  - Basis (read on 2026-12-04), on the processors and the memory of such a virtual machine. Kata's configuration: a
    `default_vcpus` below 0 gives it every core of the server; `default_maxmemory` at 0 lets it grow to the server's
    memory; its memory is not taken in advance (`enable_mem_prealloc`, off); `reclaim_guest_freed_memory`, off by
    default, lets "the hypervisor ... reclaim guest freed memory" and "may sometimes reduce the speed of memory
    access". The kernel's free page reporting page: the guest reports the pages "currently unused by the system", 2
    seconds after "any page of a sufficiently high order is freed". The kernel's KSM page: built "to fit more virtual
    machines into physical memory, by sharing the data common between them", off until `run` is set to 1; QEMU marks
    its guests for it by default (`mem-merge`), Cloud Hypervisor with `mergeable=on`. Proxmox's page on KSM: "it can
    expose VMs to side-channel attacks".

## 6. Credentials

- **6.1 The Claude login is central.** Login, logout and account switch happen in a terminal or container made for
  that, outside any project. A login is reused by the user's sessions and NEVER repeated per session.
- **6.2 No `claude setup-token`**: its token cannot establish Remote Control sessions (5.8).
- **6.3 The virtual credentials file.** A FUSE filesystem serves `.credentials.json` of a session's Claude home. On
  EVERY read it rebuilds the file from separate files: the Claude login of the session's account and the MCP sign-ins
  of that project. A write is split back to the file each part belongs to.
  - It covers the single file, NEVER the whole Claude home.
  - Reads and writes are sequential, and the kernel does not cache the file.
  - No other event handling: only the FUSE server touches the separate files, and it reads them again every time.
  - It unmounts automatically when its process exits.
  - Written in Go; Rust for this one piece would be inconvenient.
  - Basis: the CLI writes a temp file and renames it over `.credentials.json`; on a mount point the rename fails with
    `EBUSY`, and the CLI then writes the file in place and deletes the temp file. It opens the file again on every
    request, so a login changed elsewhere is seen with no remount. `fusermount3`'s `auto_unmount` did not unmount; an
    own watchdog process did, in about 100 ms.
  - Basis: a token refresh takes the locks `<Claude home>/.oauth_refresh.lock` and `<resolved Claude home path>.lock`
    and waits while another process holds either. With each project's Claude home mounted at `<account folder>/home`,
    the second lock lands in the account folder that all the user's containers share, so the refreshes of one account
    wait for each other across containers (tested with the lock held from outside one container, not with two
    containers refreshing at once). A failed refresh rewrites the file with empty tokens.
- **6.4 The FUSE server runs inside the session container.** No user namespaces. The container gets the `SYS_ADMIN`
  capability and `/dev/fuse`. Only our start program holds them ("Then sounds good to me"), as the
  container's root; it does the mounts, serves the virtual file and starts Claude's side as a normal user with no
  capabilities, so Claude NEVER holds the mount right.
  - Basis: in Podman and in Docker that normal user was logged in through the virtual file, and was refused on reading
    the separate login file, unmounting, mounting and killing the FUSE server.
  - On a cluster (read from the Kubernetes and containerd sources, not tested): `/dev/fuse` comes from a device plugin;
    where AppArmor is on, the pods need a profile that allows the mount, containerd's default having `deny mount`; the
    Pod Security "baseline" level cannot be enforced on the namespace of the session pods.
- **6.5 MCP sign-ins are credentials**: kept on the user's volume, separately per project, so the same MCP server in
  another project asks for a new sign-in. The state of a sign-in is "always read from disk because it might change any
  point in time". For an MCP server that authenticates with a token (4.3), each member enters their own token, kept on
  their volume like the sign-ins.
  - Basis: the CLI's MCP page (`code.claude.com/docs/en/mcp`) documents `headers` and `env` in a server's entry,
    `${VAR}` expanded in them "in `.mcp.json`" without saying whether a file given with `--mcp-config` is expanded
    too, and `headersHelper`, a command run at each connection that prints the headers, listed for servers given with
    `--mcp-config`. NOT tested: which of them carries a token per user is a proof owed (`docs/WORKLIST.md`).
- **6.6 Volumes.** What is under the home folder (for example `~/.secrets`) lives on a home volume per user; scratch
  data lives on the project volume. One Claude home per project, user and Claude account, on the user's
  volume; the CLI's temp folder (`CLAUDE_CODE_TMPDIR`) in a per-user subfolder of the project volume, its sockets being
  named after process ids.
- **6.7 Sign-ins of the tools inside a session.** Authentication happens inside the session, never in the web
  application. For git: Git Credential Manager with the user's own accounts, "not other manual magic stuff". The same
  holds for the `gh`, `az` and `gcloud` CLIs and for any other CLI that signs in through a browser.
  - It "needs to be usable by people with little experience".
  - The tokens are kept, not requested again "all the time": each tool keeps its sign-in under the home folder, which
    every session of the user mounts (6.6), so a sign-in is made once per user and tool.
  - The device code is accepted: the company's Entra tenant does not block it.
  - A real browser inside the container is rejected: people would sign in again, without their password manager.
  - MCP sign-ins MUST work: "that's not optional". Pasting back the address of the page the browser could not reach is
    accepted, provided the system knows that an address was requested at all.
  - The session image sets a command of ours as `BROWSER`. It passes every address a tool asks to open to the web
    application, which shows it to the user as a link; when the address redirects to localhost, the page asks for the
    address pasted back and the command requests it inside the container. An MCP server is signed in from the
    project's page (`claude mcp login <name>`); a tool that never asks for a browser is signed in from an accounts
    page, in a terminal.
  - Git Credential Manager keeps its credentials in its `plaintext` store, on the user's volume: "plaintext store is
    fine". It labels that store unsecure; its memory-only store would ask again after every restart.
  - Basis (each tool run in a terminal with an empty home and no display): Git Credential Manager 2.6.1 for GitHub
    prints a link and a code with `--device` and refuses `--browser` ("requires a desktop session"). `az` 2.91.0 falls
    back to the device code when it finds no browser; with `BROWSER` set it hands that command a sign-in address whose
    redirect is `http://localhost:<port>`, and a request sent from the same machine reaches its listener. `gcloud`
    504.0.1 prints a link and asks for the verification code the browser shows, `BROWSER` set or not. `gh` tries the
    device flow first (its source). Each keeps its sign-in under the home folder (`~/.config/gh`, `~/.azure`,
    `~/.config/gcloud`, and `~/.gcm/store` for the `plaintext` store).
  - Basis (`claude mcp login` against a local stand-in server, made-up account): it calls the `BROWSER` command even
    with no display; with none set it calls `xdg-open` only when `DISPLAY` is set, and otherwise only prints the
    address. Its redirect is `http://localhost:<random port>/callback`. The sign-in completes both when the callback
    address is pasted at its prompt and when it is requested over HTTP from the same machine, and lands in the
    `mcpOAuth` part of the credentials file. Not tested: the `/mcp` panel inside a session.

## 7. Architecture

- **7.1 Stack.** Go for the backend. Vite, React, Tailwind, TanStack Query and Router and Lucide icons for the frontend,
  set up as in the reference repository (1.5).
- **7.2 Two commands.** The web application and the FUSE server are two separate commands.
- **7.3 Container providers.** One layer with an implementation for Kubernetes, Docker and Podman, each configured by
  its own environment variables. A provider lists containers by label, starts, stops and removes a container
  from one common description, and runs a command inside one with a terminal attached (a two-way stream, a resize and
  the exit code). The session operations of 5 sit on top, the same for every provider. Basis: the same Docker API calls
  listed, opened a terminal in, resized and read the exit code of a container on Docker and on Podman, so one
  implementation covers both.
- **7.4 Storage providers.** Their own layer, each tied to the runtime it works with:

  | Provider | Runs with | A volume is | Size cap | Disk usage |
  |---|---|---|---|---|
  | `directory-local` | Docker, Podman | a directory on the server | no | null |
  | `directory-k8s` | Kubernetes | a directory on the node, through a storage class | no | null |
  | `lvm-k8s` | Kubernetes | a LINSTOR volume, through its storage class | yes | read from the volume |

  LVM without Kubernetes (`lvm-local`) is "unnecessary" and not built. A storage provider creates, removes and, where
  it can, resizes a volume, lists the volumes by kind (user or project) and keeps a small metadata record on each (7.7).
- **7.5 Cluster.** k3s. One server at first, perhaps a second. Each volume has one copy and is read and written over the
  network from the other server (LINSTOR). No Azure Key Vault: "ignore key vault and such, this is not going to azure".
- **7.6 Caps.** A container has a CPU, a memory and a disk cap. The interface shows space usage and the caps, so the
  user is aware of them. Basis: a container reads its own memory and CPU limits and use from its cgroup files.
- **7.7 No database.** "I would very much like to avoid having to use a database." The volumes and their metadata are
  the only source of truth: the users are the user volumes, the projects the project volumes, and each volume's
  metadata holds what must be known without opening it (a user's email; a project's name, owner and members). Sessions
  are inside the user's volume and are read through a container (5.3, 5.16). Hidden files inside the user, project and
  session folders are used wherever they help. A user's settings are a YAML file on the user's own volume.
- **7.8 The session image** carries the tools the sessions need: the `gh` and `az` CLIs and the MCP plugins and
  transports installed in advance (Figma, iubenda, PostHog and others).
- **7.9 Mail** goes through the mail code of 1.5.
- **7.10 Tests against a cluster** run on a k3s that Testcontainers starts during the test run, and MUST be fully
  repeatable: no test depends on a cluster that already exists. Basis: Testcontainers' `k3s` module (v0.45.0) returns
  a kubeconfig and loads local images. Whether LINSTOR, the `/dev/fuse` device plugin and AppArmor run inside that k3s
  is not tested.
- **7.11 The look: a modern textual interface.** "Sort of a modern dos textual gui / tui", with "progress bars with that
  style, borders and buttons with that style". The look is aligned on one page showing the components before any screen
  is redrawn; the first interface artifact was rejected ("just terrible").
  - A first components page rendered it as DOS and 8-bit graphics (DOS blue, pixel type, hard black shadows): "too old
    style". The concept to follow is that of a public website the user named; its address is in the local memory notes.
  - A second page in that concept: "The concept is better but for some reason feels a bit "off"", "Perhaps the issue is
    that there are too many colors".
  - No brown: "I just don't like the color of the progress bars though, especially the brown".
  - Light and dark: "both". The accent is yellow, not that website's orange: "ok". The type is JetBrains Mono, over
    Geist Mono: "jetbrains mono".
  - The shadows: "the shadow of the box perhaps is too light", "and of the buttons", "and for the buttons seems it's
    only below and nothing on the right". A solid shadow on the buttons was "dramatically intense": it "should just be
    like the boxes". Boxes and buttons cast the same dotted shadow, to the right and below.
  - READING of the concept: a plain monospace face, a slate palette, thin frames with the title on the border, dotted
    shadows, flat buttons with an edge, folder tabs, solid bars.
  - READING of "off": the second page used four colours (yellow, blue, brown, red), one heavy line on every element,
    heavy type and a dense shadow. A third page keeps one ink colour, the yellow accent and red for danger alone, heavy
    lines on frames and thin ones on controls, regular and medium weights, a sparse dotted shadow: "looks better".
- **7.12 API.** "yes I want to use OpenAPI, zod, etc.": the web application's API is written first as an OpenAPI
  contract, and what `react.md` builds on it holds: the generated client and hooks, zod, React Hook Form, Problem
  Details errors, the CSRF header, shadcn/ui, react-i18next. The terminal stream is outside the contract.
- **7.13 Go tooling**, taken from the reference repository (1.5), where the user pointed: "check the go.md in
  the project I gave you as reference for the tooling". `go.md` here is that file less its one line on database
  schemas: golangci-lint, `go vet`, govulncheck, `go mod tidy`, the standard `testing` package, Testcontainers. The
  server's tooling is named by that repository's project rule file: Go with the `toolchain` directive, `kong`, `.env`
  through `godotenv` then the environment, `echo/v5`, `oapi-codegen` for the server and `orval` for the web client from
  one `api/openapi.yaml`, RFC 9457 Problem Details, `log/slog` in JSON; golangci-lint, govulncheck, GoReleaser and air
  pinned by the `Makefile` into `.bin/`. Not taken: PostgreSQL and GORM (7.7).
- **7.14 Up to date.** "Ensure the tooling is up to date": every tool and dependency, of the server and of the
  frontend, is at its latest stable version, checked on its registry, NEVER at the reference repository's pin.
- **7.15 Easy to use, easy to read, on a phone too.** The interface "Needs to be easy to use, easy to read, needs to be
  easy to use from the phone". The pages "go full width (with a max width)" and stay "left aligned", "like with a side
  bar or something like that".
- **7.16 Layout of the repository.** "we should have a platform web but also shared components under shared",
  organised as the reference repository (1.5): how its code is organised and shared, how it uses Vite.
  - READING: the web application lives in `platform-web/`, its frontend in `platform-web/web/`, and the code the
    commands share in `shared/`, joined by a Go workspace, as that repository lays them out. That repository keeps no
    frontend code in its shared folder: the components the pages share are `platform-web/web/src/components/`.
- **7.17 The interface before the server.** The frontend is drawn first, on made-up data, with no tests and no TanStack
  Query: "it's not the actual implementation server side yet so it's ok". Both come with the server (7.12).
- **7.18 The screens.** Rulings on the interface artifact.
  - The side bar. Entries for the projects page and the accounts page "make absolutely no sense, the projects is
    literally below with "your projects", so just add an add icon on the right of your projects". Shared projects
    "should be in the list of your projects" with an icon "so they are clear that are shared", not the link one: "I
    don't really like the sharing icon, because it's the link one". "the account with the avatar should be
    in the bottom of the bar, when clicked there should be the accounts screen with the preferences, settings, whatever
    the stuff we need".
  - No initials of the members under a project's name: "I have no clue what the letters in the rounded squares are",
    "they make no sense".
  - "We don't need to explain what a container is".
  - The session "must be MUCH MUCH MUCH more compact". It has tabs "like for the project itself": a terminal (5.17),
    "claude code itself", "the list of processes with the ability of terminating them", "a tab with the tasks that
    claude code is running", and MCP servers, plugins and skills, each in "its own tab" (4.3). "the context / this week
    / fable this week and so on should be compact". "the cpu, memory and space of the project of a session should be
    integrated in the header of the session". On a phone "the various status / load / progress bar should be inside a
    box that opens and close": "they take too much space and are not the priority".
  - The header of a session. Of the Restart and Stop buttons: "these should be aligned to the project name on the
    right". Of the account the session runs on, shown there with its plan: "the name of the current user is useless
    here, also "Team" ... there are no "Team" sessions". Of the label of the session's state: "this should be more an
    icon of some kind in the claude code title tab or even just an higlighting of that tab (just the selector)".
    - READING: the buttons sit on the line of the project name, at its right end, on a wide screen the line of the
      session name too. The account leaves the header alone: the lists of sessions keep it. The state is a marker
      in the Claude Code tab, the yellow one when the session needs the user, the pulsing one while it works, none
      when it is idle or stopped.
  - "no modals they are crap and unusable".
    - READING: it holds for the whole interface, not for the session alone: a form or a list opens in the page. The
      one modal is the confirmation before a project is deleted (4.2).
    - "in general modals must always have some messaging".
  - Adding: "the add mcp should just be a button in the mcp list that opens the add inside the same box like edit
    does. The same goes for plug-ins and skills and the members".
  - The MCP servers tab of a session: "buttons sign in sign out should be aligned on the right and have the same size,
    no need to indicate signed in if it's signed in only an indication when there is an error of some kind or the Auth
    is required"; "no need to give details on if the mcp is a remote address, the Auth type or if it's a command".
    - READING: a server that takes a token (6.5) has the same two buttons; Sign in opens a field for the token.
  - The account screen: "is useless to indicate logged in and the sign out button should be on the right aligned
    properly, like the sign in on the right in other sections". "This also apply to the tools, no signed in tag, sign
    out in the right like the sign in button".
    - READING: an account that is logged out keeps its label, as the indication that a login is required.
  - The preferences, of the switch that read "Dark mode": "it should be "Theme" with light mode, system, dark mode ...
    like with a switch selector of some kind".
    - READING: one row, "Theme", with three segments, Light, System and Dark, each with its icon. System follows the
      device, also while the page is open, and is where a new visitor starts; the choice is remembered in the browser.
  - Files: the message "Drop files here, or tap to choose them" "can be removed, we need a simple upload button and
    the drag and drop just work automatically" (4.6).
    - READING: a file opens in the box of the files, in the place of the list, and comes to the top of the screen; its
      row is the link that opens it.
  - An opened file: "The open in a new tab must be next to the back and download buttons, no reason to waste all this
    space, also the file size and change time must be below the path to the file not the other way around".
  - No footer with the name, the link to the source code and the licence: "remove it".
  - The project of the quick sessions (4.5) carries no label: "place a ... golden star next to the name (or on the
    right) in the project list".
  - "no need for these silly explanations", said of the text under the title of the Projects page, of the Tasks
    box and of the Processes box.
    - READING: no page and no box carries a text under its title that explains it. What a box shows of its content
      (the size and date of an opened file) is not an explanation.
  - The other short texts go too: "the things you showed me in the screenshot can be removed", said of the seventeen
    marked on screenshots of the interface: the hints under a field, the lines that tell the choices of a form
    apart, the line under a switch, the notes at the bottom of a box, the lines under the tools of the account
    screen, the line in the box that deletes a project and the line of the sign-in page.
    - READING: what stays is what the user acts on: the instructions inside a sign-in step, the message of the
      modal, a state that needs the user, an empty list, an error and a notice.
  - "You need to use better the visual cues".
    - READING: an icon takes the place of a text label wherever the icon is clear: the tabs, the counts in a row, the
      kind of an MCP server.
