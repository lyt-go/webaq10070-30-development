<template>
  <section class="page release-page" data-module="release">
    <header class="page-head">
      <div>
        <h2>公开发布确认</h2>
        <p class="page-desc">
          从冻结的 Vite 构建版本打开工作台与简报两个页面，逐项批准实际要发布的脚本、样式与入口；
          调试资料留在内部。发布按「路径 + 哈希」核对审批范围，旧审批不会放行新版本新增资料。
        </p>
      </div>
      <div class="page-actions">
        <button class="btn ghost" type="button" data-testid="reset-release" @click="resetAll">恢复示例数据</button>
      </div>
    </header>

    <div class="stat-row">
      <article class="stat-card"><span class="stat-label">冻结构建版本</span><strong class="stat-value">{{ snapshot.builds }}</strong></article>
      <article class="stat-card"><span class="stat-label">已批准审批</span><strong class="stat-value">{{ snapshot.approved }}/{{ snapshot.approvals }}</strong></article>
      <article class="stat-card"><span class="stat-label">交付 / 驳回任务</span><strong class="stat-value">{{ snapshot.delivered }} / {{ snapshot.rejected }}</strong></article>
      <article class="stat-card"><span class="stat-label">站点公开文件</span><strong class="stat-value">{{ snapshot.publicFiles }}</strong></article>
      <article class="stat-card"><span class="stat-label">内部留存调试资料</span><strong class="stat-value">{{ snapshot.internalKept }}</strong></article>
    </div>

    <div class="release-tabs" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        class="release-tab"
        :class="{ active: activeTab === tab.key }"
        :data-testid="`tab-${tab.key}`"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- 冻结构建版本与页面实际资源 -->
    <div v-if="activeTab === 'builds'" class="tab-panel" data-testid="panel-builds">
      <article v-for="build in state.builds" :key="build.id" class="release-card">
        <header class="release-card-head">
          <div>
            <h3>{{ build.id }} · {{ build.version }}</h3>
            <p class="page-desc">{{ build.note }}</p>
          </div>
          <span class="badge badge-blue">{{ build.files.length }} 个文件</span>
        </header>
        <p class="meta-line">
          构建时刻 {{ build.builtAt }} ｜ 来源 {{ build.source }}
        </p>

        <div class="grid-2">
          <div v-for="pg in build.pages" :key="pg.page" class="page-resource-box">
            <h4 class="box-title">{{ pg.page }} 实际加载（{{ pg.entryPath }}）</h4>
            <ul class="ref-list">
              <li v-for="ref in pg.references" :key="ref" class="mono">
                <span class="ref-kind" :data-kind="kindOf(build, ref)">{{ kindLabel(build, ref) }}</span>
                {{ ref }}
              </li>
            </ul>
          </div>
        </div>

        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr><th>文件路径</th><th>类型</th><th>可见性</th><th>哈希</th><th>体积</th><th>使用页面</th><th>说明</th></tr>
            </thead>
            <tbody>
              <tr v-for="file in build.files" :key="file.path" :data-visibility="file.visibility">
                <td class="mono">{{ file.path }}</td>
                <td>{{ file.kind }}</td>
                <td>
                  <span class="badge" :class="file.visibility === '公开' ? 'badge-green' : 'badge-yellow'">{{ file.visibility }}</span>
                </td>
                <td class="mono">{{ file.hash }}</td>
                <td>{{ file.size }} B</td>
                <td>{{ file.usedBy.join('、') }}</td>
                <td>{{ file.note }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </div>

    <!-- 发布审批 -->
    <div v-if="activeTab === 'approvals'" class="tab-panel" data-testid="panel-approvals">
      <div class="page-actions" style="margin-bottom: 12px">
        <button class="btn primary" type="button" data-testid="new-approval" @click="openApprovalDraft()">
          登记发布审批
        </button>
      </div>
      <article v-for="approval in state.approvals" :key="approval.id" class="release-card">
        <header class="release-card-head">
          <div>
            <h3>{{ approval.id }} · {{ approval.title }}</h3>
            <p class="page-desc">{{ approval.note }}</p>
          </div>
          <span class="badge" :class="approvalStatusClass(approval.status)">{{ approval.status }}</span>
        </header>
        <p class="meta-line">
          针对构建 <strong>{{ approval.buildId }}</strong> ｜ 申请人 {{ approval.requestedBy }} ｜ 审批人 {{ approval.reviewedBy || '—' }}
          ｜ 登记 {{ approval.createdAt }} ｜ 决定 {{ approval.decidedAt || '—' }}
        </p>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>批准文件（路径 + 哈希已固化）</th><th>类型</th><th>哈希</th></tr></thead>
            <tbody>
              <tr v-for="item in approval.scope" :key="item.path">
                <td class="mono">{{ item.path }}</td>
                <td>{{ item.kind }}</td>
                <td class="mono">{{ item.hash }}</td>
              </tr>
              <tr v-if="!approval.scope.length">
                <td colspan="3" class="empty-state">尚未勾选任何文件，审批范围为空</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="row-actions" style="margin-top: 10px">
          <button v-if="approval.status === '草稿'" class="btn" type="button" @click="openApprovalDraft(approval.id)">编辑范围</button>
          <button v-if="approval.status === '草稿'" class="btn ghost" type="button" @click="onRejectApproval(approval.id)">驳回</button>
          <button v-if="approval.status !== '已作废'" class="btn ghost" type="button" @click="onRevokeApproval(approval.id)">作废</button>
        </div>
      </article>
    </div>

    <!-- 发布任务 -->
    <div v-if="activeTab === 'jobs'" class="tab-panel" data-testid="panel-jobs">
      <div class="release-card">
        <h3>提交发布申请</h3>
        <form class="analysis-form" @submit.prevent="onSubmitPublish">
          <label>依据审批
            <select v-model="publishForm.approvalId" data-testid="job-approval">
              <option v-for="a in state.approvals" :key="a.id" :value="a.id">{{ a.id }}（{{ a.status }}，构建 {{ a.buildId }}）</option>
            </select>
          </label>
          <label>目标构建
            <select v-model="publishForm.buildId" data-testid="job-build">
              <option v-for="b in state.builds" :key="b.id" :value="b.id">{{ b.id }} · {{ b.version }}</option>
            </select>
          </label>
          <label>站点
            <input v-model="publishForm.site" data-testid="job-site" required />
          </label>
          <label>页面
            <select v-model="publishForm.page" data-testid="job-page">
              <option v-for="pg in currentBuildPages" :key="pg.page" :value="pg.page">{{ pg.page }}</option>
            </select>
          </label>
          <label class="check-line">
            <input v-model="publishForm.includeDebug" type="checkbox" data-testid="job-include-debug" />
            申请中夹带调试资料（用于验证拦截）
          </label>
          <button class="btn primary" type="submit" data-testid="job-submit">核对范围并发布</button>
        </form>
        <p class="page-desc">
          申请文件默认取该页面在目标构建中实际引用的全部资源；勾选「夹带调试资料」会把同页 sourcemap 一并提交，
          用来确认调试资料会被拦截、留在内部。
        </p>
        <p v-if="publishMessage" class="result-line" :class="publishOk ? 'ok' : 'bad'" data-testid="job-message">
          {{ publishMessage }}
        </p>
      </div>

      <article v-for="job in [...state.jobs].reverse()" :key="job.id" class="release-card">
        <header class="release-card-head">
          <div>
            <h3>{{ job.id }} · {{ job.site }}（{{ job.page }}）</h3>
            <p class="page-desc">{{ job.message }}</p>
          </div>
          <span class="badge" :class="jobStatusClass(job.status)">{{ job.status }}</span>
        </header>
        <p class="meta-line">
          依据审批 <strong>{{ job.approvalId }}</strong>（构建 {{ job.buildId }}）｜ 申请人 {{ job.requestedBy }}
          ｜ 申请 {{ job.requestedAt }} ｜ 交付 {{ job.deliveredAt || '—' }}
        </p>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>申请文件</th><th>核对结果</th><th>判定说明</th></tr></thead>
            <tbody>
              <tr v-for="check in job.checks" :key="check.path" :data-ok="String(check.ok)">
                <td class="mono">{{ check.path }}</td>
                <td>
                  <span class="badge" :class="check.ok ? 'badge-green' : 'badge-red'">{{ check.ok ? '在范围内' : '越界拦截' }}</span>
                </td>
                <td>{{ check.reason }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="row-actions" style="margin-top: 10px">
          <button
            v-if="job.status === '已驳回'"
            class="btn"
            type="button"
            :data-testid="`retry-${job.id}`"
            @click="onRetry(job.id)"
          >
            按原审批范围重试
          </button>
        </div>
      </article>
    </div>

    <!-- 站点交付与访客核对 -->
    <div v-if="activeTab === 'sites'" class="tab-panel" data-testid="panel-sites">
      <article v-for="site in sites" :key="site.name" class="release-card">
        <header class="release-card-head">
          <div>
            <h3>{{ site.name }}</h3>
            <p class="page-desc">{{ site.desc }}</p>
          </div>
        </header>
        <div v-for="view in visitorViews(site.name)" :key="view.page" class="visitor-box">
          <h4 class="box-title">访客打开正式页面：{{ view.page }}</h4>
          <ul class="ref-list">
            <li v-for="res in view.resources" :key="res.path" class="mono">
              <span class="badge" :class="res.served ? 'badge-green' : 'badge-red'">{{ res.served ? '可加载' : '未提供' }}</span>
              <span class="ref-kind" :data-kind="res.kind">{{ res.kind }}</span>
              {{ res.path }} <small class="mono">{{ res.hash }}</small>
            </li>
          </ul>
        </div>
        <details class="cross-module-panel">
          <summary>该站点对外提供的全部文件（{{ publicFiles(site.name).length }}）</summary>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>文件</th><th>类型</th><th>页面</th><th>哈希</th><th>交付任务</th><th>时刻</th></tr></thead>
              <tbody>
                <tr v-for="f in publicFiles(site.name)" :key="f.site + f.path">
                  <td class="mono">{{ f.path }}</td>
                  <td>{{ f.kind }}</td>
                  <td>{{ f.page }}</td>
                  <td class="mono">{{ f.hash }}</td>
                  <td>{{ f.deliveredBy }}</td>
                  <td>{{ f.deliveredAt }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </details>
      </article>
      <article class="release-card internal-card">
        <h3>内部留存（不对访客发布）</h3>
        <p class="page-desc">下列调试资料存在于冻结版本中，但任何审批都不会把它们纳入公开范围，站点文件清单里也没有它们。</p>
        <ul class="ref-list">
          <li v-for="item in internalFiles" :key="item.build + item.path" class="mono">
            <span class="badge badge-yellow">内部</span>
            {{ item.build }} · {{ item.path }}
          </li>
        </ul>
      </article>
    </div>

    <!-- 审计时间线 -->
    <div v-if="activeTab === 'events'" class="tab-panel" data-testid="panel-events">
      <div class="audit-timeline">
        <h3>发布审计时间线</h3>
        <div v-for="event in [...state.events].reverse()" :key="event.id" class="audit-entry">
          <span class="audit-date">{{ event.at }}</span>
          <span class="audit-op"><strong>{{ event.action }}</strong> · {{ event.target }} — {{ event.detail }}</span>
          <span class="audit-operator">{{ event.actor }}</span>
        </div>
      </div>
    </div>

    <!-- 审批范围编辑弹窗 -->
    <div v-if="approvalDraft.open" class="modal-backdrop" data-testid="approval-modal">
      <form class="modal" @submit.prevent="onSaveApproval">
        <h3>{{ approvalDraft.id ? '编辑审批范围' : '登记发布审批' }}</h3>
        <label class="create-field"><span>审批标题</span>
          <input v-model="approvalDraft.title" data-testid="ap-title" required />
        </label>
        <label class="create-field"><span>冻结构建版本</span>
          <select v-model="approvalDraft.buildId" data-testid="ap-build" @change="onApprovalBuildChange">
            <option v-for="b in state.builds" :key="b.id" :value="b.id">{{ b.id }} · {{ b.version }}</option>
          </select>
        </label>
        <label class="create-field"><span>申请人</span>
          <input v-model="approvalDraft.requestedBy" data-testid="ap-requester" required />
        </label>
        <label class="create-field"><span>审批人</span>
          <input v-model="approvalDraft.reviewedBy" data-testid="ap-reviewer" />
        </label>
        <div class="scope-box">
          <div class="scope-toolbar">
            <span class="page-desc">勾选实际要对访客发布的文件（调试资料禁止勾选）</span>
            <button type="button" class="btn" @click="selectPublicOnly">仅全选公开文件</button>
          </div>
          <label v-for="file in approvalBuildFiles" :key="file.path" class="scope-item" :class="{ disabled: file.visibility === '内部' }">
            <input
              type="checkbox"
              :value="file.path"
              :disabled="file.visibility === '内部'"
              v-model="approvalDraft.selectedPaths"
            />
            <span class="mono">{{ file.path }}</span>
            <span class="badge" :class="file.visibility === '公开' ? 'badge-green' : 'badge-yellow'">{{ file.visibility }}</span>
            <small class="mono">{{ file.hash }}</small>
          </label>
        </div>
        <label class="create-field"><span>备注</span>
          <input v-model="approvalDraft.note" data-testid="ap-note" />
        </label>
        <p v-if="approvalDraft.error" class="error-text">{{ approvalDraft.error }}</p>
        <div class="page-actions">
          <button class="btn" type="button" @click="approvalDraft.open = false">取消</button>
          <button class="btn" type="button" data-testid="ap-save-draft" @click="saveDraft(false)">存为草稿</button>
          <button class="btn primary" type="submit" data-testid="ap-approve">批准并固化范围</button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

import {
  getApproval,
  getBuild,
  publicFilesOfSite,
  rejectApproval,
  retryPublish,
  saveApproval as saveApprovalApi,
  submitPublish,
  revokeApproval,
  releaseSnapshot,
  visitorView,
} from '@/release/domain'
import { releaseState, resetReleaseState } from '@/release/store'
import type { BuildFile, ReleaseState } from '@/release/types'

const state = ref<ReleaseState>(releaseState())
const activeTab = ref('builds')
const tabs = [
  { key: 'builds', label: '冻结构建与页面资源' },
  { key: 'approvals', label: '发布审批' },
  { key: 'jobs', label: '发布任务与范围核对' },
  { key: 'sites', label: '站点交付（访客核对）' },
  { key: 'events', label: '审计时间线' },
]

const snapshot = computed(() => releaseSnapshot())

function refresh(): void {
  state.value = releaseState()
}

function resetAll(): void {
  resetReleaseState()
  refresh()
}

function kindOf(build: { files: BuildFile[] }, path: string): string {
  return build.files.find((f) => f.path === path)?.kind ?? '未知'
}
function kindLabel(build: { files: BuildFile[] }, path: string): string {
  return kindOf(build, path)
}

const sites = [
  { name: 'workbench.example.test', desc: '工作台正式站点' },
  { name: 'bulletin.example.test', desc: '现场简报正式站点' },
]
function publicFiles(site: string) {
  return publicFilesOfSite(site)
}
function visitorViews(site: string) {
  const build = state.value.builds[0]
  return build.pages.map((pg) => visitorView(site, pg.page))
}
const internalFiles = computed(() =>
  state.value.builds.flatMap((b) =>
    b.files.filter((f) => f.visibility === '内部').map((f) => ({ build: b.id, path: f.path })),
  ),
)

function approvalStatusClass(status: string): string {
  if (status === '已批准') return 'badge-green'
  if (status === '草稿') return 'badge-blue'
  return 'badge-red'
}
function jobStatusClass(status: string): string {
  if (status === '已交付' || status === '已重试') return 'badge-green'
  if (status === '已驳回') return 'badge-red'
  return 'badge-gray'
}

// ===== 审批草稿 =====
const approvalDraft = reactive({
  open: false,
  id: '',
  buildId: 'B1',
  title: '',
  requestedBy: '',
  reviewedBy: '',
  selectedPaths: [] as string[],
  note: '',
  error: '',
})

const approvalBuildFiles = computed<BuildFile[]>(() => getBuild(approvalDraft.buildId)?.files ?? [])

function openApprovalDraft(id?: string): void {
  approvalDraft.error = ''
  if (id) {
    const approval = getApproval(id)
    if (!approval) return
    approvalDraft.open = true
    approvalDraft.id = approval.id
    approvalDraft.buildId = approval.buildId
    approvalDraft.title = approval.title
    approvalDraft.requestedBy = approval.requestedBy
    approvalDraft.reviewedBy = approval.reviewedBy
    approvalDraft.selectedPaths = approval.scope.map((s) => s.path)
    approvalDraft.note = approval.note
  } else {
    Object.assign(approvalDraft, {
      open: true,
      id: '',
      buildId: state.value.builds[0]?.id ?? '',
      title: '',
      requestedBy: '',
      reviewedBy: '',
      selectedPaths: [],
      note: '',
      error: '',
    })
  }
}

function onApprovalBuildChange(): void {
  approvalDraft.selectedPaths = []
}

function selectPublicOnly(): void {
  approvalDraft.selectedPaths = approvalBuildFiles.value.filter((f) => f.visibility === '公开').map((f) => f.path)
}

function onSaveApproval(): void {
  saveDraft(true)
}
function saveDraft(decide: boolean): void {
  const result = saveApprovalApi({
    buildId: approvalDraft.buildId,
    title: approvalDraft.title,
    requestedBy: approvalDraft.requestedBy,
    reviewedBy: approvalDraft.reviewedBy,
    selectedPaths: approvalDraft.selectedPaths,
    decide,
    note: approvalDraft.note,
  })
  if (!result.ok) {
    approvalDraft.error = result.message
    return
  }
  approvalDraft.open = false
  refresh()
}

function onRejectApproval(id: string): void {
  const reviewer = window.prompt('审批人', '部署人员·周岚') ?? ''
  const reason = window.prompt('驳回原因', '本轮不发布') ?? ''
  const result = rejectApproval(id, reviewer, reason)
  window.alert(result.message)
  refresh()
}
function onRevokeApproval(id: string): void {
  const reviewer = window.prompt('操作人', '部署人员·周岚') ?? ''
  const reason = window.prompt('作废原因', '审批停止使用') ?? ''
  const result = revokeApproval(id, reviewer, reason)
  window.alert(result.message)
  refresh()
}

// ===== 发布任务 =====
const publishForm = reactive({
  approvalId: 'A1',
  buildId: 'B1',
  site: 'workbench.example.test',
  page: '工作台',
  includeDebug: false,
})
const publishMessage = ref('')
const publishOk = ref(false)

const currentBuildPages = computed(() => getBuild(publishForm.buildId)?.pages ?? [])

function onSubmitPublish(): void {
  const build = getBuild(publishForm.buildId)
  if (!build) return
  let files = [build.pages.find((p) => p.page === publishForm.page)?.entryPath ?? '']
  const page = build.pages.find((p) => p.page === publishForm.page)
  if (page) files = [page.entryPath, ...page.references]
  if (publishForm.includeDebug) {
    const debug = build.files.filter((f) => f.visibility === '内部' && f.usedBy.includes(publishForm.page)).map((f) => f.path)
    files = [...files, ...debug]
  }
  const result = submitPublish({
    approvalId: publishForm.approvalId,
    buildId: publishForm.buildId,
    site: publishForm.site,
    page: publishForm.page,
    requestedBy: '发布人员·陈晨',
    requestedFiles: files,
  })
  publishOk.value = result.ok
  publishMessage.value = result.message
  refresh()
}

function onRetry(jobId: string): void {
  const result = retryPublish(jobId, '发布人员·陈晨')
  publishOk.value = result.ok
  publishMessage.value = result.message
  window.alert(result.message)
  refresh()
}
</script>

<style scoped>
.release-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
.release-tab { border: 1px solid var(--border); background: #fff; border-radius: 999px; padding: 8px 16px; cursor: pointer; font-size: 13px; }
.release-tab.active { background: var(--brand); border-color: var(--brand); color: #fff; }
.tab-panel { display: flex; flex-direction: column; gap: 16px; }
.release-card { background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 16px; }
.release-card-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 8px; }
.release-card-head h3 { margin: 0 0 4px; font-size: 16px; }
.meta-line { font-size: 12px; color: var(--muted); margin: 4px 0 12px; }
.page-resource-box { border: 1px solid var(--border); border-radius: 8px; padding: 12px; background: #fafbfc; }
.box-title { font-size: 13px; margin: 0 0 8px; }
.ref-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
.ref-kind { display: inline-block; min-width: 52px; font-size: 11px; border-radius: 4px; padding: 1px 6px; margin-right: 6px; background: #e6ede7; color: #344e40; text-align: center; }
.ref-kind[data-kind="调试资料"] { background: #fef3c7; color: #92400e; }
.ref-kind[data-kind="样式"] { background: #dbeafe; color: #1e40af; }
.ref-kind[data-kind="脚本"] { background: #dcfce7; color: #166534; }
.ref-kind[data-kind="页面入口"] { background: #ede9fe; color: #5b21b6; }
.scope-box { border: 1px solid var(--border); border-radius: 8px; padding: 10px; max-height: 260px; overflow-y: auto; margin-bottom: 12px; }
.scope-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.scope-item { display: flex; align-items: center; gap: 8px; padding: 6px 4px; border-bottom: 1px solid #f0f2f5; font-size: 13px; }
.scope-item.disabled { opacity: 0.55; }
.scope-item small { color: var(--muted); margin-left: auto; }
.visitor-box { border-left: 3px solid var(--brand); background: #fafbfc; padding: 10px 12px; border-radius: 6px; margin-bottom: 10px; }
.internal-card { border-style: dashed; border-color: #ca8a04; }
.check-line { flex-direction: row !important; align-items: center; gap: 6px; }
.result-line { margin-top: 10px; font-size: 13px; font-weight: 600; }
.result-line.ok { color: #166534; }
.result-line.bad { color: #991b1b; }
tr[data-ok="false"] td { background: #fef2f2; }
tr[data-visibility="内部"] td { background: #fffbeb; }
</style>
