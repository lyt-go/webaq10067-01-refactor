import { createRouter, createWebHistory } from 'vue-router'

import ModuleEntryRoute from '@/components/ModuleEntryRoute.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // 运营概览及其全量目录 / 种子放在独立懒加载块，不进入业务入口首屏脚本。
    { path: '/', name: 'overview', component: () => import('@/views/Overview.vue') },
    // 所有业务模块共用带代次守卫 / 失败重试 / 返回安全的入口宿主，
    // 具体模块脚本由宿主按 moduleKey 动态 import 为独立 chunk。
    { path: '/:moduleKey', name: 'module', component: ModuleEntryRoute, props: true },
  ],
})

export default router
