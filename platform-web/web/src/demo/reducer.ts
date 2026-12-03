import { demoNow } from '@/demo/time'
import type {
  DemoAction,
  DemoState,
  FileEntry,
  Process,
  Session,
} from '@/demo/types'

function withoutProcess(processes: Process[], pid: number): Process[] {
  return processes
    .filter((process) => process.pid !== pid)
    .map((process) => ({
      ...process,
      children: withoutProcess(process.children, pid),
    }))
}

function upsert<T extends { id: string }>(items: T[], item: T): T[] {
  return items.some((entry) => entry.id === item.id)
    ? items.map((entry) => (entry.id === item.id ? item : entry))
    : [...items, item]
}

function withFiles(
  entries: FileEntry[],
  path: string[],
  files: FileEntry[],
): FileEntry[] {
  const [head, ...rest] = path
  if (head === undefined) return [...entries, ...files]
  return entries.map((entry) =>
    entry.name === head && entry.children
      ? { ...entry, children: withFiles(entry.children, rest, files) }
      : entry,
  )
}

function withoutProject(state: DemoState, projectId: string): DemoState {
  const servers = state.mcpServers.filter(
    (server) => server.projectId === projectId,
  )
  return {
    ...state,
    quickProjectId:
      state.quickProjectId === projectId ? null : state.quickProjectId,
    projects: state.projects.filter((project) => project.id !== projectId),
    sessions: state.sessions.filter(
      (session) => session.projectId !== projectId,
    ),
    containers: state.containers.filter(
      (container) => container.projectId !== projectId,
    ),
    mcpServers: state.mcpServers.filter(
      (server) => server.projectId !== projectId,
    ),
    plugins: state.plugins.filter((plugin) => plugin.projectId !== projectId),
    skills: state.skills.filter((skill) => skill.projectId !== projectId),
    linkRequests: state.linkRequests.filter(
      (request) => !servers.some((server) => server.id === request.serverId),
    ),
    projectFiles: Object.fromEntries(
      Object.entries(state.projectFiles).filter(([id]) => id !== projectId),
    ),
  }
}

function mapSession(
  state: DemoState,
  sessionId: string,
  change: (session: Session) => Session,
): DemoState {
  return {
    ...state,
    sessions: state.sessions.map((session) =>
      session.id === sessionId ? change(session) : session,
    ),
  }
}

function setContainerRunning(
  state: DemoState,
  projectId: string,
  running: boolean,
): DemoState['containers'] {
  const known = state.containers.some(
    (container) => container.projectId === projectId,
  )
  if (!known) {
    return [
      ...state.containers,
      {
        projectId,
        running,
        cpuUsed: 0.1,
        cpuCap: 2,
        memoryUsedGb: 0.4,
        memoryCapGb: 4,
      },
    ]
  }
  return state.containers.map((container) =>
    container.projectId === projectId ? { ...container, running } : container,
  )
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'signIn':
      return { ...state, signedIn: true, refused: false }
    case 'refuse':
      return { ...state, refused: true }
    case 'signOut':
      return { ...state, signedIn: false, refused: false }
    case 'addProject':
      return {
        ...state,
        projects: [
          ...state.projects,
          {
            id: action.id,
            name: action.name,
            members: [{ email: state.user, owner: true }],
            usedGb: 0,
            capGb: 20,
            folders: [],
            spaceRequested: false,
          },
        ],
      }
    case 'addMember':
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.projectId
            ? {
                ...project,
                members: [
                  ...project.members,
                  { email: action.email, owner: false },
                ],
              }
            : project,
        ),
      }
    case 'removeMember':
      if (action.email === state.user) {
        return withoutProject(state, action.projectId)
      }
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.projectId
            ? {
                ...project,
                members: project.members.filter(
                  (member) => member.email !== action.email,
                ),
              }
            : project,
        ),
      }
    case 'deleteProject':
      return withoutProject(state, action.projectId)
    case 'setQuickProject':
      return { ...state, quickProjectId: action.projectId }
    case 'requestSpace':
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.projectId
            ? { ...project, spaceRequested: true }
            : project,
        ),
      }
    case 'startSession':
      return {
        ...state,
        sessions: [action.session, ...state.sessions],
        containers: setContainerRunning(state, action.session.projectId, true),
        projects: state.projects.map((project) =>
          project.id === action.session.projectId &&
          !project.folders.includes(action.session.folder)
            ? {
                ...project,
                folders: [...project.folders, action.session.folder],
              }
            : project,
        ),
      }
    case 'stopSession':
      return mapSession(state, action.sessionId, (session) => ({
        ...session,
        state: 'stopped',
        context: null,
        processes: [],
      }))
    case 'resumeSession': {
      const resumed = state.sessions.find(
        (session) => session.id === action.sessionId,
      )
      const next = mapSession(state, action.sessionId, (session) => ({
        ...session,
        state: 'idle',
        changedAt: demoNow,
      }))
      return resumed
        ? {
            ...next,
            containers: setContainerRunning(next, resumed.projectId, true),
          }
        : next
    }
    case 'renameSession':
      return mapSession(state, action.sessionId, (session) => ({
        ...session,
        name: action.name,
      }))
    case 'restartSession':
      return mapSession(state, action.sessionId, (session) => ({
        ...session,
        state: 'idle',
        processes: [],
      }))
    case 'killProcess':
      return mapSession(state, action.sessionId, (session) => ({
        ...session,
        processes: withoutProcess(session.processes, action.pid),
      }))
    case 'stopContainer':
      return {
        ...state,
        containers: setContainerRunning(state, action.projectId, false),
        sessions: state.sessions.map((session) =>
          session.projectId === action.projectId
            ? { ...session, state: 'stopped', context: null, processes: [] }
            : session,
        ),
      }
    case 'finishMcpSignIn':
      return {
        ...state,
        mcpServers: state.mcpServers.map((server) =>
          server.id === action.serverId
            ? { ...server, signedIn: true }
            : server,
        ),
        linkRequests: state.linkRequests.filter(
          (request) => request.serverId !== action.serverId,
        ),
      }
    case 'signOutMcp':
      return {
        ...state,
        mcpServers: state.mcpServers.map((server) =>
          server.id === action.serverId
            ? { ...server, signedIn: false }
            : server,
        ),
      }
    case 'saveMcpServer':
      return {
        ...state,
        mcpServers: upsert(state.mcpServers, action.server),
      }
    case 'removeMcpServer':
      return {
        ...state,
        mcpServers: state.mcpServers.filter(
          (server) => server.id !== action.serverId,
        ),
        linkRequests: state.linkRequests.filter(
          (request) => request.serverId !== action.serverId,
        ),
      }
    case 'savePlugin':
      return { ...state, plugins: upsert(state.plugins, action.plugin) }
    case 'removePlugin':
      return {
        ...state,
        plugins: state.plugins.filter(
          (plugin) => plugin.id !== action.pluginId,
        ),
      }
    case 'saveSkill':
      return { ...state, skills: upsert(state.skills, action.skill) }
    case 'removeSkill':
      return {
        ...state,
        skills: state.skills.filter((skill) => skill.id !== action.skillId),
      }
    case 'addFiles':
      return action.place === 'home'
        ? {
            ...state,
            homeFiles: withFiles(state.homeFiles, action.path, action.files),
          }
        : {
            ...state,
            projectFiles: {
              ...state.projectFiles,
              [action.projectId]: withFiles(
                state.projectFiles[action.projectId] ?? [],
                action.path,
                action.files,
              ),
            },
          }
    case 'dismissLinkRequest':
      return {
        ...state,
        linkRequests: state.linkRequests.filter(
          (request) => request.id !== action.requestId,
        ),
      }
    case 'setTool':
      return {
        ...state,
        tools: state.tools.map((tool) =>
          tool.id === action.toolId
            ? { ...tool, signedIn: action.signedIn }
            : tool,
        ),
      }
    case 'addAccount':
      return { ...state, accounts: [...state.accounts, action.account] }
    case 'setAccountLogin':
      return {
        ...state,
        accounts: state.accounts.map((account) =>
          account.id === action.accountId
            ? { ...account, loggedIn: action.loggedIn }
            : account,
        ),
      }
    case 'setRemind':
      return { ...state, remind: action.remind }
  }
}
