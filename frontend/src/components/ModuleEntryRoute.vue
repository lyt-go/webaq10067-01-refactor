<template>
  <section class="entry-host" :data-entry-key="moduleKey" :data-entry-phase="phase">
    <div
      v-if="phase === 'loading'"
      class="entry-state entry-loading"
      data-testid="entry-loading"
      role="status"
      aria-live="polite"
    >
      <span class="entry-spinner" aria-hidden="true"></span>
      <p class="entry-state-text">正在加载{{ moduleKey }}入口的办理脚本…</p>
    </div>

    <div
      v-else-if="phase === 'error'"
      class="entry-state entry-error"
      data-testid="entry-error"
      role="alert"
      aria-live="assertive"
    >
      <h3 class="entry-error-title">入口脚本加载失败</h3>
      <p class="entry-error-target">目标入口：{{ route.path }}</p>
      <p class="error-text entry-error-message">{{ errorMessage || '脚本网络加载失败' }}</p>
      <p class="entry-error-hint">脚本可能因网络波动未能送达，可在当前目标重新加载，已登记的数据不会丢失。</p>
      <button
        class="btn primary entry-retry-btn"
        type="button"
        data-testid="entry-retry"
        @click="retry"
      >
        重试
      </button>
    </div>

    <component
      :is="entryComponent"
      v-else-if="phase === 'ready' && entryComponent"
      :key="`${moduleKey}-${attempt}`"
    />
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { Component } from 'vue'
import { useRoute } from 'vue-router'

import { EntryLoadController } from '@/entries/entry-loader'
import { markEntryFailed, markEntryReady, shouldRestoreFailedVisit } from '@/entries/history-marker'

const props = defineProps<{ moduleKey: string }>()
const route = useRoute()

type Phase = 'loading' | 'ready' | 'error'
const phase = ref<Phase>('loading')
const entryComponent = ref<Component | null>(null)
const errorMessage = ref('')
const attempt = ref(0)

const controller = new EntryLoadController()
let alive = true

async function selectEntry(key: string): Promise<void> {
  const outcome = await controller.select(key)
  // 组件已卸载（例如路由快速切换到另一个入口）或该响应已被更新的选择取代：
  // 迟到的结果一律丢弃，绝不渲染旧入口组件或旧记录。
  if (!alive) return
  if (!outcome.ok) {
    if (outcome.stale) return
    entryComponent.value = null
    phase.value = 'error'
    errorMessage.value = outcome.error.message
    // 标记这次访问失败（history.state + sessionStorage）：
    // 浏览器返回恢复该条目时保持失败态，不会自动变成可办理页面。
    markEntryFailed(key)
    return
  }
  entryComponent.value = outcome.component
  phase.value = 'ready'
  markEntryReady(key)
}

function retry(): void {
  if (phase.value !== 'error') return
  // 目标脚本首次加载失败后，当前文档模块表中该 URL 的动态导入结果可能已被
  // 标记为失败，同 URL 再次 import 不会重新发起请求。整页重载“原目标”是最
  // 可靠的重试：浏览器重新拉取入口脚本，业务数据在 localStorage 中，
  // 成功后仍可办理同一笔待确认分片。先清除失败访问标记，让重载后的宿主自动加载。
  markEntryReady(props.moduleKey)
  window.location.reload()
}

onMounted(() => {
  // 浏览器返回到一次此前失败的访问（含整页返回后文档重载）：
  // 恢复失败面板，而不是自动重新拉取并变成可办理页面。
  if (shouldRestoreFailedVisit(props.moduleKey)) {
    phase.value = 'error'
    entryComponent.value = null
    errorMessage.value = '该入口上次访问时脚本加载失败，请重试'
    attempt.value += 1
    return
  }
  attempt.value += 1
  void selectEntry(props.moduleKey)
})

onBeforeUnmount(() => {
  alive = false
  controller.invalidate()
})
</script>

<style scoped>
.entry-host {
  min-height: 240px;
}
.entry-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 56px 24px;
  border: 1px solid var(--border, #d8dee6);
  border-radius: 12px;
  background: #fff;
  text-align: center;
}
.entry-loading .entry-state-text {
  margin: 0;
  color: var(--muted, #64748b);
  font-size: 14px;
}
.entry-spinner {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 3px solid #dbe4ee;
  border-top-color: var(--brand, #1f6feb);
  animation: entry-spin 0.8s linear infinite;
}
@keyframes entry-spin {
  to {
    transform: rotate(360deg);
  }
}
.entry-error {
  align-items: flex-start;
  text-align: left;
}
.entry-error-title {
  margin: 0;
  font-size: 18px;
  color: #b42318;
}
.entry-error-target {
  margin: 0;
  font-size: 13px;
  color: var(--muted, #64748b);
  word-break: break-all;
}
.entry-error-message {
  margin: 0;
  font-size: 14px;
}
.entry-error-hint {
  margin: 0;
  font-size: 13px;
  color: var(--muted, #64748b);
  max-width: 560px;
  line-height: 1.7;
}
.entry-retry-btn {
  margin-top: 4px;
  min-width: 96px;
}
</style>
