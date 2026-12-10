/** 公开发布确认领域：冻结构建、发布审批、发布任务与站点交付记录。 */

// 文件用途：访客必需的脚本/样式/入口，还是仅限内部的调试资料
export type FileKind = '页面入口' | '脚本' | '样式' | '调试资料'
// 发布可见性：公开文件随站点交付，内部文件不向访客提供
export type FileVisibility = '公开' | '内部'

// 冻结构建产物清单中的单个文件
export type BuildFile = {
  path: string
  kind: FileKind
  visibility: FileVisibility
  hash: string
  size: number
  // 哪些页面入口会实际加载该文件
  usedBy: string[]
  note: string
}

// 页面入口与其实际引用的资源
export type PageEntry = {
  page: string
  entryPath: string
  references: string[]
}

// 冻结构建版本：一次 Vite 构建输出的不可变快照
export type FrozenBuild = {
  id: string
  version: string
  builtAt: string
  source: string
  pages: PageEntry[]
  files: BuildFile[]
  note: string
}

// 发布审批：部署人员从冻结版本中勾选实际要公开的文件
export type ReleaseApproval = {
  id: string
  buildId: string
  title: string
  requestedBy: string
  reviewedBy: string
  createdAt: string
  decidedAt: string
  // 草稿 / 已批准 / 已驳回 / 已作废
  status: string
  // 批准的文件路径集合（精确到路径 + 哈希，随审批固化）
  scope: ApprovedFile[]
  note: string
}

export type ApprovedFile = {
  path: string
  hash: string
  kind: FileKind
}

// 发布任务：按某次审批把文件交付到候选站点
export type PublishJob = {
  id: string
  approvalId: string
  buildId: string
  site: string
  page: string
  requestedAt: string
  requestedBy: string
  // 待发布 / 已交付 / 已驳回 / 已重试
  status: string
  // 本次申请交付的文件路径
  requestedFiles: string[]
  // 范围核对结果
  checks: ScopeCheck[]
  message: string
  deliveredAt: string
}

// 单个文件的范围核对结果
export type ScopeCheck = {
  path: string
  ok: boolean
  reason: string
}

// 站点文件服务记录：访客实际能取到的文件
export type SiteFile = {
  site: string
  page: string
  path: string
  kind: FileKind
  hash: string
  deliveredBy: string
  deliveredAt: string
}

// 审计日志条目
export type ReleaseEvent = {
  id: number
  at: string
  actor: string
  action: string
  target: string
  detail: string
}

export type ReleaseState = {
  builds: FrozenBuild[]
  approvals: ReleaseApproval[]
  jobs: PublishJob[]
  siteFiles: SiteFile[]
  events: ReleaseEvent[]
  seq: number
}
