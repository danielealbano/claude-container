import type { TerminalLine } from '@/components/Terminal'
import type { IconId } from '@/lib/iconSet'

export type SessionState = 'working' | 'needsYou' | 'idle' | 'stopped'
export type Plan = 'team' | 'ultra'
export type ToolId = 'gitGithub' | 'gitAzure' | 'gh' | 'az' | 'gcloud'

export interface ClaudeAccount {
  id: string
  email: string
  plan: Plan
  weekUsage: number | null
  fableUsage: number | null
  loggedIn: boolean
}

export interface Member {
  email: string
  owner: boolean
}

export interface Project {
  id: string
  name: string
  icon: IconId
  members: Member[]
  usedGb: number | null
  capGb: number | null
  folders: string[]
  spaceRequested: boolean
}

export interface Process {
  pid: number
  command: string
  minutes: number
  cpu: number
  memoryMb: number
  task: boolean
  children: Process[]
}

export interface ContainerUse {
  cpuUsed: number
  cpuCap: number
  memoryUsedGb: number
  memoryCapGb: number
}

export interface Session {
  id: string
  projectId: string
  name: string
  folder: string
  accountId: string
  state: SessionState
  context: number | null
  changedAt: string
  container: ContainerUse | null
  processes: Process[]
  transcript: TerminalLine[]
  shell: TerminalLine[]
}

export type McpServerKind = 'remote' | 'command'

export type McpServerAuth = 'oauth' | 'token'

export interface McpServer {
  id: string
  projectId: string
  name: string
  kind: McpServerKind
  target: string
  auth: McpServerAuth
  needsSignIn: boolean
  signedIn: boolean
  failed: boolean
}

export interface Plugin {
  id: string
  projectId: string
  name: string
  repository: string
  addedBy: string
}

export interface Skill {
  id: string
  projectId: string
  name: string
  description: string
  instructions: string
  addedBy: string
}

export interface LinkRequest {
  id: string
  sessionId: string
  serverId: string
}

export interface Tool {
  id: ToolId
  signedIn: boolean
}

export type FilePlace = 'project' | 'home'

export interface FileEntry {
  id: string
  name: string
  size: string | null
  changedAt: string
  children?: FileEntry[]
  blob?: Blob
  text?: boolean
  address?: string
}

export interface DemoState {
  signedIn: boolean
  refused: boolean
  user: string
  quickProjectId: string | null
  remind: boolean
  accounts: ClaudeAccount[]
  projects: Project[]
  sessions: Session[]
  mcpServers: McpServer[]
  plugins: Plugin[]
  skills: Skill[]
  linkRequests: LinkRequest[]
  tools: Tool[]
  projectFiles: Record<string, FileEntry[]>
  homeFiles: FileEntry[]
}

export type DemoAction =
  | { type: 'signIn' }
  | { type: 'refuse' }
  | { type: 'signOut' }
  | { type: 'addProject'; id: string; name: string; icon: IconId }
  | { type: 'addMember'; projectId: string; email: string }
  | { type: 'deleteProject'; projectId: string }
  | { type: 'setQuickProject'; projectId: string | null }
  | { type: 'requestSpace'; projectId: string }
  | { type: 'startSession'; session: Session }
  | { type: 'stopSession'; sessionId: string }
  | { type: 'resumeSession'; sessionId: string }
  | { type: 'renameSession'; sessionId: string; name: string }
  | { type: 'restartSession'; sessionId: string }
  | { type: 'killProcess'; sessionId: string; pid: number }
  | { type: 'finishMcpSignIn'; serverId: string }
  | { type: 'signOutMcp'; serverId: string }
  | { type: 'saveMcpServer'; server: McpServer }
  | { type: 'removeMcpServer'; serverId: string }
  | { type: 'savePlugin'; plugin: Plugin }
  | { type: 'removePlugin'; pluginId: string }
  | { type: 'saveSkill'; skill: Skill }
  | { type: 'removeSkill'; skillId: string }
  | {
      type: 'addFiles'
      place: FilePlace
      projectId: string
      path: string[]
      entries: FileEntry[]
    }
  | { type: 'dismissLinkRequest'; requestId: string }
  | { type: 'setTool'; toolId: ToolId; signedIn: boolean }
  | { type: 'addAccount'; account: ClaudeAccount }
  | { type: 'setAccountLogin'; accountId: string; loggedIn: boolean }
  | { type: 'setRemind'; remind: boolean }
