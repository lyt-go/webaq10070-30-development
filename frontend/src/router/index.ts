import { createRouter, createWebHistory } from 'vue-router'

import Overview from '@/views/Overview.vue'
import ReleaseConsole from '@/views/ReleaseConsole.vue'
import WorkbenchView from '@/views/WorkbenchView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'overview', component: Overview },
    // 公开发布确认使用专用控制台；通用条目视角仍可通过 /release-records 访问
    { path: '/release', name: 'release-console', component: ReleaseConsole },
    { path: '/release-records', name: 'release-records', component: WorkbenchView, props: { moduleKey: 'release' } },
    { path: '/:moduleKey', name: 'module', component: WorkbenchView, props: true },
  ],
})

export default router
