// 公开发布确认领域规则的自动化验证（独立脚本，不属于前端构建单元）
import assert from 'node:assert/strict'

import {
  evaluateScope,
  getApproval,
  getBuild,
  pageReferences,
  publicFilesOfSite,
  releaseSnapshot,
  retryPublish,
  saveApproval,
  submitPublish,
  visitorView,
} from '/workspace/frontend/src/release/domain'
import { resetReleaseState } from '/workspace/frontend/src/release/store'

let passed = 0
function check(name: string, fn: () => void): void {
  fn()
  passed += 1
  console.log(`  ✓ ${name}`)
}

resetReleaseState()
const initial = releaseSnapshot()

console.log('1) 冻结版本与页面实际资源')
check('B1 工作台页面引用 = 入口 + 3 个资源', () => {
  const b1 = getBuild('B1')!
  const refs = pageReferences(b1, '工作台')
  assert.deepEqual(refs, ['/index.html', '/assets/index-B1a1.js', '/assets/shared-B1c3.js', '/assets/index-B1d4.css'])
})
check('两页面共用 shared-B1c3 脚本', () => {
  const b1 = getBuild('B1')!
  const wb = pageReferences(b1, '工作台')
  const bb = pageReferences(b1, '现场简报')
  assert.ok(wb.includes('/assets/shared-B1c3.js') && bb.includes('/assets/shared-B1c3.js'))
})
check('B1 含 2 份内部调试 sourcemap', () => {
  const b1 = getBuild('B1')!
  assert.equal(b1.files.filter((f) => f.visibility === '内部').length, 2)
})

console.log('2) 审批范围（路径 + 哈希固化，调试资料禁止入范围）')
check('审批 A1 已批准且只含 6 个公开文件', () => {
  const a1 = getApproval('A1')!
  assert.equal(a1.status, '已批准')
  assert.equal(a1.scope.length, 6)
  assert.ok(a1.scope.every((f) => f.kind !== '调试资料'))
})
check('尝试把 sourcemap 纳入审批会被拒绝', () => {
  const r = saveApproval({
    buildId: 'B1', title: 't', requestedBy: 'x', reviewedBy: 'y',
    selectedPaths: ['/assets/index-B1a1.js.map'], decide: true, note: '',
  })
  assert.equal(r.ok, false)
  assert.match(r.message, /调试资料/)
})

console.log('3) 同版本发布范围核对')
check('工作台 4 个公开文件全部落在 A1 范围 → 通过', () => {
  const b1 = getBuild('B1')!
  const v = evaluateScope(getApproval('A1')!, b1, pageReferences(b1, '工作台'))
  assert.equal(v.ok, true)
  assert.equal(v.rejected.length, 0)
})
check('简报申请夹带 sourcemap → 越界拦截，整单不通过', () => {
  const b1 = getBuild('B1')!
  const files = [...pageReferences(b1, '现场简报'), '/assets/desk-B1b2.js.map']
  const v = evaluateScope(getApproval('A1')!, b1, files)
  assert.equal(v.ok, false)
  assert.deepEqual(v.rejected, ['/assets/desk-B1b2.js.map'])
})

console.log('4) 旧审批不放行新构建（核心剧情）')
check('A1（针对 B1）核对 B2：替换入口 + 新增脚本/样式被拦，共用脚本仍通过', () => {
  const b2 = getBuild('B2')!
  const v = evaluateScope(getApproval('A1')!, b2, pageReferences(b2, '现场简报'))
  assert.equal(v.ok, false)
  assert.ok(v.rejected.includes('/desk.html'))
  assert.ok(v.rejected.includes('/assets/desk-B2f7.js'))
  assert.ok(v.rejected.includes('/assets/bulletin-B2g8.css'))
  assert.deepEqual(v.covered, ['/assets/shared-B1c3.js'])
  const deskCheck = v.checks.find((c) => c.path === '/desk.html')!
  assert.match(deskCheck.reason, /哈希已变化/)
})
check('B2 新增调试资料同样不能被 A1 放行', () => {
  const b2 = getBuild('B2')!
  const v = evaluateScope(getApproval('A1')!, b2, ['/assets/desk-B2f7.js.map'])
  assert.equal(v.ok, false)
  assert.match(v.checks[0].reason, /内部/)
})

console.log('5) 提交发布：成功交付写站点文件，驳回不写任何文件')
const siteFilesBefore = publicFilesOfSite('verify-site.test').length
check('合规发布到新站点 → 已交付且只登记公开文件', () => {
  const r = submitPublish({
    approvalId: 'A1', buildId: 'B1', site: 'verify-site.test', page: '工作台', requestedBy: '测试',
  })
  assert.equal(r.ok, true)
  assert.equal(r.job.status, '已交付')
  const files = publicFilesOfSite('verify-site.test')
  assert.equal(files.length, 4)
  assert.ok(files.every((f) => f.kind !== '调试资料'))
})
check('越界发布 → 已驳回，站点文件不增加', () => {
  const r = submitPublish({
    approvalId: 'A1', buildId: 'B2', site: 'verify-site.test', page: '现场简报', requestedBy: '测试',
  })
  assert.equal(r.ok, false)
  assert.equal(r.job.status, '已驳回')
  assert.equal(publicFilesOfSite('verify-site.test').length, siteFilesBefore + 4)
})

console.log('6) 重试只重放原审批范围，且不影响其它已交付站点')
const rejectedJob = (() => {
  // 构造一个夹带调试资料被驳回的简报任务
  const b1 = getBuild('B1')!
  const r = submitPublish({
    approvalId: 'A1', buildId: 'B1', site: 'retry-site.test', page: '现场简报', requestedBy: '测试',
    requestedFiles: [...pageReferences(b1, '现场简报'), '/assets/desk-B1b2.js.map'],
  })
  assert.equal(r.ok, false)
  return r.job.id
})()
check('重试被驳回任务：自动剔除 sourcemap，仅交付 A1 原始 3 文件', () => {
  const r = retryPublish(rejectedJob, '测试')
  assert.equal(r.ok, true)
  assert.equal(r.job!.status, '已重试')
  assert.deepEqual(r.job!.requestedFiles.sort(), ['/desk.html', '/assets/desk-B1b2.js', '/assets/shared-B1c3.js'].sort())
  assert.ok(r.job!.checks.some((c) => c.path === '/assets/desk-B1b2.js.map' && !c.ok))
  assert.equal(publicFilesOfSite('retry-site.test').length, 3)
})
const workbenchHashBefore = publicFilesOfSite('verify-site.test').map((f) => f.hash).join('|')
check('重试不改动其它站点已交付内容', () => {
  const after = publicFilesOfSite('verify-site.test').map((f) => f.hash).join('|')
  assert.equal(after, workbenchHashBefore)
})

console.log('7) 访客视角：正式页面只加载到公开文件，无调试资料')
check('访客打开工作台站点：4 个资源全部可加载且无 sourcemap', () => {
  const view = visitorView('verify-site.test', '工作台')
  assert.equal(view.resources.length, 4)
  assert.ok(view.resources.every((r) => r.served))
  assert.ok(view.resources.every((r) => !r.path.endsWith('.map')))
})
check('种子中工作台站点与简报站点各自独立、文件互不串扰', () => {
  const wb = publicFilesOfSite('workbench.example.test')
  const bb = publicFilesOfSite('bulletin.example.test')
  assert.equal(wb.length, 4)
  assert.equal(bb.length, 3)
  assert.ok(wb.every((f) => f.site === 'workbench.example.test'))
  assert.ok(bb.every((f) => f.site === 'bulletin.example.test'))
  // 两个站点的公开清单里都不允许出现调试资料
  assert.equal([...wb, ...bb].filter((f) => f.kind === '调试资料').length, 0)
})

console.log('8) 审批状态保护')
check('未批准（草稿 A2）不能作为发布依据', () => {
  const b2 = getBuild('B2')!
  const v = evaluateScope(getApproval('A2')!, b2, pageReferences(b2, '工作台'))
  assert.equal(v.ok, false)
  assert.match(v.message, /尚未批准/)
})
check('按 B2 实际公开文件登记并批准 A2 后，B2 简报可发布', () => {
  const b2 = getBuild('B2')!
  const selected = b2.files.filter((f) => f.visibility === '公开').map((f) => f.path)
  const r = saveApproval({
    buildId: 'B2', title: 'B2 正式审批', requestedBy: '陈晨', reviewedBy: '周岚',
    selectedPaths: selected, decide: true, note: '',
  })
  assert.equal(r.ok, true)
  const pub = submitPublish({
    approvalId: r.approvalId!, buildId: 'B2', site: 'bulletin-b2.test', page: '现场简报', requestedBy: '测试',
  })
  assert.equal(pub.ok, true)
  // B2 简报页面 = /desk.html + desk-B2f7.js + shared-B1c3.js + bulletin-B2g8.css 共 4 个公开文件
  const delivered = publicFilesOfSite('bulletin-b2.test')
  assert.equal(delivered.length, 4)
  assert.ok(delivered.every((f) => f.kind !== '调试资料'))
})

resetReleaseState()
const after = releaseSnapshot()
assert.deepEqual(after, initial)
console.log(`\n全部 ${passed} 项验证通过；重置后状态与种子一致（builds=${after.builds}, jobs=${after.jobs}, publicFiles=${after.publicFiles}, internalKept=${after.internalKept}）`)
