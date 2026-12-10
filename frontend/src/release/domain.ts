import { releaseState, updateReleaseState } from './store'
import type {
  ApprovedFile,
  BuildFile,
  FrozenBuild,
  PublishJob,
  ReleaseApproval,
  ReleaseEvent,
  ScopeCheck,
  SiteFile,
} from './types'

export type ScopeVerdict = {
  ok: boolean
  checks: ScopeCheck[]
  // 申请里命中审批范围的文件
  covered: string[]
  // 申请里越界（未批准 / 哈希不符 / 调试资料）的文件
  rejected: string[]
  message: string
}

export function getBuild(buildId: string): FrozenBuild | undefined {
  return releaseState().builds.find((b) => b.id === buildId)
}

export function getApproval(approvalId: string): ReleaseApproval | undefined {
  return releaseState().approvals.find((a) => a.id === approvalId)
}

export function getJob(jobId: string): PublishJob | undefined {
  return releaseState().jobs.find((j) => j.id === jobId)
}

export function buildFile(build: FrozenBuild, path: string): BuildFile | undefined {
  return build.files.find((f) => f.path === path)
}

// 页面在该冻结版本中实际加载的资源（从构建清单的引用关系推导，而不是信任人工填报）
export function pageReferences(build: FrozenBuild, page: string): string[] {
  const entry = build.pages.find((p) => p.page === page)
  return entry ? [entry.entryPath, ...entry.references] : []
}

// 审批范围里是否包含某个「路径 + 哈希」组合：路径与哈希必须同时命中才算覆盖
export function scopeCovers(approval: ReleaseApproval, path: string, hash: string): boolean {
  return approval.scope.some((f) => f.path === path && f.hash === hash)
}

/**
 * 发布范围核对（核心规则）：
 * 1. 审批必须处于「已批准」；
 * 2. 审批固化的是它当时针对的那个冻结版本，换构建版本后旧审批不自动延伸；
 * 3. 每个申请文件按「路径 + 哈希」精确匹配审批范围，新增/被替换/哈希变化的资料一律越界；
 * 4. 调试资料（sourcemap 等内部文件）即便出现在申请里也不放行。
 */
export function evaluateScope(
  approval: ReleaseApproval,
  build: FrozenBuild,
  requestedFiles: string[],
): ScopeVerdict {
  const checks: ScopeCheck[] = []
  const covered: string[] = []
  const rejected: string[] = []

  if (approval.status !== '已批准') {
    for (const path of requestedFiles) {
      checks.push({ path, ok: false, reason: `审批 ${approval.id} 当前状态为「${approval.status}」，不能作为发布依据` })
      rejected.push(path)
    }
    return {
      ok: false,
      checks,
      covered,
      rejected,
      message: `审批 ${approval.id} 尚未批准，没有合法的文件范围可引用。`,
    }
  }

  if (approval.buildId !== build.id) {
    // 旧审批针对的是另一个冻结版本：逐个文件说明为什么不能放行
    for (const path of requestedFiles) {
      const file = buildFile(build, path)
      if (!file) {
        checks.push({ path, ok: false, reason: `文件不在冻结版本 ${build.id} 的构建清单中` })
        rejected.push(path)
        continue
      }
      if (file.visibility === '内部') {
        checks.push({ path, ok: false, reason: '调试资料仅限内部，不纳入公开发布范围' })
        rejected.push(path)
        continue
      }
      const approved = approval.scope.find((f) => f.path === path)
      if (!approved) {
        checks.push({ path, ok: false, reason: `${build.id} 的新增资料，不在审批 ${approval.id}（针对 ${approval.buildId}）范围内，旧审批不会自动放行` })
        rejected.push(path)
      } else if (approved.hash !== file.hash) {
        checks.push({ path, ok: false, reason: `文件哈希已变化：审批固化 ${approved.hash}，当前构建为 ${file.hash}，入口已被替换` })
        rejected.push(path)
      } else {
        checks.push({ path, ok: true, reason: `与审批 ${approval.id} 固化的路径和哈希一致` })
        covered.push(path)
      }
    }
    return {
      ok: rejected.length === 0,
      checks,
      covered,
      rejected,
      message: rejected.length
        ? `审批 ${approval.id} 针对 ${approval.buildId}，不能放行 ${build.id} 的 ${rejected.length} 个新增/变更资料，请使用该构建的新审批。`
        : `申请文件均与审批 ${approval.id} 固化内容一致。`,
    }
  }

  // 审批与构建一致：逐文件做路径 + 哈希核对
  for (const path of requestedFiles) {
    const file = buildFile(build, path)
    if (!file) {
      checks.push({ path, ok: false, reason: '文件不在冻结版本构建清单中' })
      rejected.push(path)
      continue
    }
    if (file.visibility === '内部') {
      checks.push({ path, ok: false, reason: '调试资料未列入公开审批范围，禁止对访客发布' })
      rejected.push(path)
      continue
    }
    if (scopeCovers(approval, path, file.hash)) {
      checks.push({ path, ok: true, reason: '在审批范围内，路径与哈希一致' })
      covered.push(path)
    } else {
      checks.push({ path, ok: false, reason: '不在审批批准的公开文件范围内' })
      rejected.push(path)
    }
  }

  return {
    ok: rejected.length === 0,
    checks,
    covered,
    rejected,
    message: rejected.length
      ? `有 ${rejected.length} 个文件超出审批范围，整单驳回；调试资料保留在内部。`
      : `全部 ${covered.length} 个文件落在审批 ${approval.id} 范围内，可交付站点。`,
  }
}

function logEvent(draft: { events: ReleaseEvent[]; seq: number }, action: string, target: string, detail: string, actor = '系统'): void {
  draft.events.push({ id: draft.seq, at: new Date().toLocaleString('zh-CN', { hour12: false }), actor, action, target, detail })
  draft.seq += 1
}

export type SaveApprovalInput = {
  buildId: string
  title: string
  requestedBy: string
  reviewedBy: string
  // 勾选的文件路径；内部调试资料不应出现在这里
  selectedPaths: string[]
  decide: boolean
  note: string
}

// 登记/批准一次发布审批：把勾选文件的「路径 + 哈希」固化进审批范围
export function saveApproval(input: SaveApprovalInput): { ok: boolean; message: string; approvalId?: string } {
  const build = getBuild(input.buildId)
  if (!build) return { ok: false, message: `没有找到冻结版本 ${input.buildId}` }

  const selected = build.files.filter((f) => input.selectedPaths.includes(f.path))
  const internal = selected.filter((f) => f.visibility === '内部')
  if (internal.length) {
    return { ok: false, message: `调试资料不能纳入公开发布审批：${internal.map((f) => f.path).join('、')}` }
  }
  if (input.decide && selected.length === 0) {
    return { ok: false, message: '批准前至少要勾选一个公开文件' }
  }

  let approvalId = ''
  updateReleaseState((draft) => {
    const existing = draft.approvals.find((a) => a.buildId === input.buildId && a.status === '草稿')
    const scope: ApprovedFile[] = selected.map((f) => ({ path: f.path, hash: f.hash, kind: f.kind }))
    if (existing) {
      existing.title = input.title
      existing.requestedBy = input.requestedBy
      existing.reviewedBy = input.reviewedBy
      existing.scope = scope
      existing.note = input.note
      if (input.decide) {
        existing.status = '已批准'
        existing.decidedAt = new Date().toLocaleString('zh-CN', { hour12: false })
      }
      approvalId = existing.id
      logEvent(draft, input.decide ? '批准发布' : '更新审批草稿', existing.id, `固化 ${scope.length} 个公开文件（构建 ${input.buildId}）`, input.reviewedBy || '发布人员')
    } else {
      approvalId = `A${draft.seq}`
      const now = new Date().toLocaleString('zh-CN', { hour12: false })
      draft.approvals.push({
        id: approvalId,
        buildId: input.buildId,
        title: input.title,
        requestedBy: input.requestedBy,
        reviewedBy: input.reviewedBy,
        createdAt: now,
        decidedAt: input.decide ? now : '',
        status: input.decide ? '已批准' : '草稿',
        scope,
        note: input.note,
      })
      draft.seq += 1
      logEvent(draft, input.decide ? '批准发布' : '提交审批', approvalId, `固化 ${scope.length} 个公开文件（构建 ${input.buildId}）`, input.reviewedBy || input.requestedBy)
    }
  })
  return { ok: true, message: input.decide ? `审批 ${approvalId} 已批准，范围已固化` : `审批草稿 ${approvalId} 已保存`, approvalId }
}

// 驳回审批（本轮不发布）
export function rejectApproval(approvalId: string, reviewer: string, reason: string): { ok: boolean; message: string } {
  const approval = getApproval(approvalId)
  if (!approval) return { ok: false, message: `没有找到审批 ${approvalId}` }
  if (approval.status === '已批准') return { ok: false, message: '已批准的审批不能驳回，如需停用请作废' }
  updateReleaseState((draft) => {
    const target = draft.approvals.find((a) => a.id === approvalId)
    if (target) {
      target.status = '已驳回'
      target.reviewedBy = reviewer
      target.decidedAt = new Date().toLocaleString('zh-CN', { hour12: false })
      logEvent(draft, '驳回审批', approvalId, reason || '未说明原因', reviewer)
    }
  })
  return { ok: true, message: `审批 ${approvalId} 已驳回` }
}

// 作废审批（使其不能再作为发布依据）
export function revokeApproval(approvalId: string, reviewer: string, reason: string): { ok: boolean; message: string } {
  const approval = getApproval(approvalId)
  if (!approval) return { ok: false, message: `没有找到审批 ${approvalId}` }
  updateReleaseState((draft) => {
    const target = draft.approvals.find((a) => a.id === approvalId)
    if (target) {
      target.status = '已作废'
      target.decidedAt = new Date().toLocaleString('zh-CN', { hour12: false })
      logEvent(draft, '作废审批', approvalId, reason || '审批停止使用', reviewer)
    }
  })
  return { ok: true, message: `审批 ${approvalId} 已作废，后续发布不能再引用` }
}

export type PublishInput = {
  approvalId: string
  buildId: string
  site: string
  page: string
  requestedBy: string
  // 缺省取该页面在冻结版本里实际引用的全部资源
  requestedFiles?: string[]
}

/**
 * 提交发布：按审批范围核对申请文件。
 * - 全部落在范围内：登记站点文件（只登记公开文件），任务「已交付」；
 * - 存在越界文件：任务「已驳回」，不写入任何站点文件；
 * - 每次交付按 (站点, 路径) 去重更新，重试同一审批只重放其原始范围，不动其它站点已交付内容。
 */
export function submitPublish(input: PublishInput): { ok: boolean; job: PublishJob; message: string } {
  const approval = getApproval(input.approvalId)
  if (!approval) throw new Error(`没有找到审批 ${input.approvalId}`)
  const build = getBuild(input.buildId)
  if (!build) throw new Error(`没有找到冻结版本 ${input.buildId}`)

  const requestedFiles = input.requestedFiles ?? pageReferences(build, input.page)
  const verdict = evaluateScope(approval, build, requestedFiles)
  const now = new Date().toLocaleString('zh-CN', { hour12: false })

  let job!: PublishJob
  updateReleaseState((draft) => {
    const jobId = `J${draft.seq}`
    draft.seq += 1
    job = {
      id: jobId,
      approvalId: input.approvalId,
      buildId: input.buildId,
      site: input.site,
      page: input.page,
      requestedAt: now,
      requestedBy: input.requestedBy,
      status: verdict.ok ? '已交付' : '已驳回',
      requestedFiles,
      checks: verdict.checks,
      message: verdict.message,
      deliveredAt: verdict.ok ? now : '',
    }
    draft.jobs.push(job)
    if (verdict.ok) {
      for (const path of verdict.covered) {
        const file = buildFile(build, path)
        if (!file || file.visibility !== '公开') continue
        const siteFile: SiteFile = {
          site: input.site,
          page: input.page,
          path: file.path,
          kind: file.kind,
          hash: file.hash,
          deliveredBy: jobId,
          deliveredAt: now,
        }
        // 同站点同路径覆盖更新，不产生重复条目；其它站点的记录保持不动
        const idx = draft.siteFiles.findIndex((s) => s.site === input.site && s.path === path)
        if (idx >= 0) draft.siteFiles[idx] = siteFile
        else draft.siteFiles.push(siteFile)
      }
      logEvent(draft, '站点交付', jobId, `${input.site} 交付 ${verdict.covered.length} 个公开文件（审批 ${input.approvalId}）`)
    } else {
      logEvent(draft, '驳回发布', jobId, verdict.message)
    }
  })
  return { ok: verdict.ok, job, message: verdict.message }
}

/**
 * 重试发布：只允许重放该审批原始固化范围、且属于指定页面的文件。
 * 重试不重新解释新版本，也不触碰其它站点已经成功交付的文件。
 */
export function retryPublish(
  originalJobId: string,
  operator: string,
): { ok: boolean; job?: PublishJob; message: string } {
  const original = getJob(originalJobId)
  if (!original) return { ok: false, message: `没有找到发布任务 ${originalJobId}` }
  const approval = getApproval(original.approvalId)
  if (!approval) return { ok: false, message: '原任务引用的审批已不存在' }
  const build = getBuild(original.buildId)
  if (!build) return { ok: false, message: '原任务引用的冻结版本已不存在' }

  // 以审批固化范围为准，再按原任务页面过滤；任何不在审批里的文件都不会被重试带上
  const allowedPaths = new Set(approval.scope.map((f) => f.path))
  const retryFiles = original.requestedFiles.filter((p) => allowedPaths.has(p))
  const dropped = original.requestedFiles.filter((p) => !allowedPaths.has(p))
  const verdict = evaluateScope(approval, build, retryFiles)
  const now = new Date().toLocaleString('zh-CN', { hour12: false })

  let job: PublishJob | undefined
  updateReleaseState((draft) => {
    const jobId = `J${draft.seq}`
    draft.seq += 1
    job = {
      id: jobId,
      approvalId: approval.id,
      buildId: build.id,
      site: original.site,
      page: original.page,
      requestedAt: now,
      requestedBy: operator,
      status: verdict.ok ? '已重试' : '已驳回',
      requestedFiles: retryFiles,
      checks: [
        ...verdict.checks,
        ...dropped.map((path) => ({ path, ok: false, reason: '重试仅重放审批原始范围，该文件被自动剔除' })),
      ],
      message: verdict.ok
        ? `按审批 ${approval.id} 原始范围重试成功；仅作用于 ${original.site}，其它站点已交付内容不受影响。`
        : verdict.message,
      deliveredAt: verdict.ok ? now : '',
    }
    draft.jobs.push(job)
    if (verdict.ok) {
      for (const path of verdict.covered) {
        const file = buildFile(build, path)
        if (!file || file.visibility !== '公开') continue
        const siteFile: SiteFile = {
          site: original.site,
          page: original.page,
          path: file.path,
          kind: file.kind,
          hash: file.hash,
          deliveredBy: jobId,
          deliveredAt: now,
        }
        const idx = draft.siteFiles.findIndex((s) => s.site === original.site && s.path === path)
        if (idx >= 0) draft.siteFiles[idx] = siteFile
        else draft.siteFiles.push(siteFile)
      }
      logEvent(draft, '重试交付', jobId, `重放审批 ${approval.id} 原始范围至 ${original.site}，不影响其它站点`)
    } else {
      logEvent(draft, '重试驳回', jobId, verdict.message)
    }
  })
  return { ok: verdict.ok, job, message: job?.message ?? verdict.message }
}

// 访客视角：某站点当前实际对外提供的文件（内部调试资料永远不会出现在这里）
export function publicFilesOfSite(site: string): SiteFile[] {
  return releaseState().siteFiles.filter((s) => s.site === site)
}

// 模拟访客打开正式页面：返回页面加载到的资源，并标注每个资源当前是否仍在站点上可取
export function visitorView(site: string, page: string): { site: string; page: string; resources: { path: string; kind: string; served: boolean; hash: string }[] } {
  const delivered = publicFilesOfSite(site).filter((s) => s.page === page)
  const servedPaths = new Set(delivered.map((s) => s.path))
  // 从最近交付该页面的任务还原页面引用
  const jobs = releaseState().jobs.filter((j) => j.site === site && j.page === page && (j.status === '已交付' || j.status === '已重试'))
  const latest = jobs[jobs.length - 1]
  const paths = latest ? latest.requestedFiles : delivered.map((s) => s.path)
  const hashOf = (path: string) => delivered.find((s) => s.path === path)?.hash ?? ''
  return {
    site,
    page,
    resources: paths.map((path) => ({
      path,
      kind: delivered.find((s) => s.path === path)?.kind ?? '未知',
      served: servedPaths.has(path),
      hash: hashOf(path),
    })),
  }
}

export function releaseSnapshot() {
  const state = releaseState()
  return {
    builds: state.builds.length,
    approvals: state.approvals.length,
    approved: state.approvals.filter((a) => a.status === '已批准').length,
    jobs: state.jobs.length,
    delivered: state.jobs.filter((j) => j.status === '已交付' || j.status === '已重试').length,
    rejected: state.jobs.filter((j) => j.status === '已驳回').length,
    publicFiles: state.siteFiles.length,
    internalKept: state.builds.reduce(
      (sum, b) => sum + b.files.filter((f) => f.visibility === '内部').length,
      0,
    ),
  }
}
