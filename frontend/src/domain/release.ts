import type { EntryRow } from '@/data/types'

// 公开发布确认（通用条目视角）：每个发布批次在工作台里留一条可检索记录；
// 真正的「路径 + 哈希」范围核对与站点交付逻辑在 @/release/domain.ts。
export const MODULE = 'release'
export const ENTITY = '公开发布确认'
export const NAME = '公开发布确认'
export const OPERATION_TERM = '确认发布'
export const FIELDS = ['发布批次', '冻结版本', '站点名称', '页面入口', '审批编号', '公开文件数', '调试资料处置', '稿件标识', '经手编辑', '登记日期', '备注']
export const REQUIRED_FIELDS = ['发布批次', '冻结版本', '站点名称', '页面入口']
export const STATUS_ORDER = ['草稿', '待确认', '已确认', '已撤回']
export const ACTION_RULES: Record<string, string> = { '确认发布': '已确认', '提交确认': '待确认', '撤回记录': '已撤回' }

const BATCH_RE = /^REL-\d{4}$/
const VERSION_RE = /^\d{4}\.\d{2}\.\d{2}-[\w.]+$/
const VALID_PAGES = ['工作台', '现场简报']
const VALID_DEBUG_DISPOSAL = ['留内部不发布', '随版本内部归档', '已申请剥离']

export function validate(values: Record<string, string>): string[] {
  const errors: string[] = []
  for (const f of REQUIRED_FIELDS) { if (!values[f]?.trim()) errors.push(f) }
  if (values['发布批次']?.trim() && !BATCH_RE.test(values['发布批次'].trim())) errors.push('发布批次格式需为 REL-XXXX')
  if (values['冻结版本']?.trim() && !VERSION_RE.test(values['冻结版本'].trim())) errors.push('冻结版本格式需为 YYYY.MM.DD-后缀')
  if (values['页面入口']?.trim() && !VALID_PAGES.includes(values['页面入口'].trim())) errors.push(`页面入口必须为：${VALID_PAGES.join('、')}`)
  if (values['调试资料处置']?.trim() && !VALID_DEBUG_DISPOSAL.includes(values['调试资料处置'].trim())) errors.push(`调试资料处置必须为：${VALID_DEBUG_DISPOSAL.join('、')}`)
  if (values['公开文件数']?.trim() && (!/^\d+$/.test(values['公开文件数'].trim()) || Number(values['公开文件数']) < 0)) errors.push('公开文件数需为非负整数')
  if (values['稿件标识']?.trim() && !/^RELS-\d{4}$/.test(values['稿件标识'].trim())) errors.push('稿件标识格式需为 RELS-XXXX')
  return errors
}

export function actionTarget(action: string): string | undefined { return ACTION_RULES[action] }

export function domainSnapshot(rows: EntryRow[]) {
  const byStatus = Object.fromEntries(STATUS_ORDER.map((s) => [s, rows.filter((r) => r.status === s).length]))
  const bySite: Record<string, number> = {}
  for (const r of rows) { bySite[String(r['站点名称'] ?? '未知')] = (bySite[String(r['站点名称'] ?? '未知')] || 0) + 1 }
  const totalPublic = rows.reduce((sum, r) => sum + (Number(r['公开文件数']) || 0), 0)
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}批次记录`,
    count: rows.length,
    abnormal: rows.filter((r) => r.abnormal).length,
    byStatus,
    siteCount: Object.keys(bySite).length,
    bySite,
    totalPublicFiles: totalPublic,
    debugKeptInternal: rows.filter((r) => String(r['调试资料处置'] ?? '').includes('留内部')).length,
  }
}

export function releasesBySite(rows: EntryRow[]): Record<string, number> {
  const d: Record<string, number> = {}
  for (const r of rows) { d[String(r['站点名称'] ?? '未知')] = (d[String(r['站点名称'] ?? '未知')] || 0) + 1 }
  return d
}

export function releasesByPage(rows: EntryRow[]): Record<string, number> {
  const d: Record<string, number> = {}
  for (const r of rows) { d[String(r['页面入口'] ?? '未知')] = (d[String(r['页面入口'] ?? '未知')] || 0) + 1 }
  return d
}

// 跨模块：发布批次引用的冻结版本必须能在构建产物登记的编译版本中找到
export function checkReleaseAgainstArtifact(version: string, artifactRows: EntryRow[]): boolean {
  return artifactRows.some((r) => String(r['编译版本'] ?? '').includes(version.slice(0, 10)))
}

// 统计每个审批编号被多少发布批次引用
export function releasesByApproval(rows: EntryRow[]): Record<string, number> {
  const d: Record<string, number> = {}
  for (const r of rows) { d[String(r['审批编号'] ?? '未知')] = (d[String(r['审批编号'] ?? '未知')] || 0) + 1 }
  return d
}
