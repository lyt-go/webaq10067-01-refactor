import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'dom'
export const ENTITY = 'DOM节点'
export const NAME = 'DOM节点'
export const OPERATION_TERM = "确认节点"
export const FIELDS = ["节点标签", "子节点数", "渲染时刻", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["节点标签", "子节点数", "渲染时刻"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认节点": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

const KNOWN_TAGS = ['div', 'span', 'a', 'p', 'ul', 'ol', 'li', 'table', 'tr', 'td', 'th', 'section', 'article', 'header', 'footer', 'nav', 'main', 'aside', 'form', 'input', 'button', 'label', 'textarea', 'select', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'img', 'video', 'audio', 'canvas', 'svg', 'script', 'style', 'link', 'meta', 'body', 'html']

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const tag = (values['节点标签'] || '').trim().toLowerCase()
  if (tag && !KNOWN_TAGS.includes(tag)) {
    warnings.push(`节点标签"${tag}"非标准HTML元素`)
  }
  const childCount = parseInt((values['子节点数'] || '').trim(), 10)
  if (isNaN(childCount) || childCount < 0) warnings.push('子节点数必须为非负整数')
  if (!isNaN(childCount) && childCount > 1000) warnings.push('子节点数超过1000，可能存在DOM膨胀')
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^DOM-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为DOM-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const tag = (values['节点标签'] || '').trim().toLowerCase()
  if (tag) {
    const layouts = listRows('layout')
    if (layouts.length && layouts.some(row => String(row['触发元素'] || '').toLowerCase().includes(tag))) {
      issues.push(`标签"${tag}"在布局偏移模块中被标记为触发元素`)
    }
    const paints = listRows('paint')
    if (paints.length && paints.some(row => String(row['涉及元素'] || '').toLowerCase().includes(tag))) {
      issues.push(`标签"${tag}"在绘制事件模块中被引用`)
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  let totalChildren = 0
  const tagDist: Record<string, number> = {}
  for (const row of rows) {
    const count = parseInt(String(row['子节点数'] || '0'), 10)
    totalChildren += isNaN(count) ? 0 : count
    const tag = String(row['节点标签'] || 'unknown')
    tagDist[tag] = (tagDist[tag] || 0) + 1
  }
  const confirmed = rows.filter(row => row.status === '已确认').length
  const largeNodes = rows.filter(row => {
    const count = parseInt(String(row['子节点数'] || '0'), 10)
    return !isNaN(count) && count > 500
  }).length
  return {
    totalChildren,
    confirmedNodes: confirmed,
    largeNodes,
    avgChildrenPerNode: rows.length ? Math.round(totalChildren / rows.length) : 0,
    uniqueTags: Object.keys(tagDist).length,
    tagDistribution: tagDist,
    domComplexityScore: calcDomComplexity(rows),
  }
}

function calcDomComplexity(rows: EntryRow[]): number {
  if (!rows.length) return 100
  let totalChildren = 0
  for (const row of rows) {
    const count = parseInt(String(row['子节点数'] || '0'), 10)
    totalChildren += isNaN(count) ? 0 : count
  }
  const avgChildren = totalChildren / rows.length
  return Math.round(Math.max(0, 100 - Math.min(avgChildren / 2, 100)))
}

export function domainSnapshot(rows: EntryRow[]) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}聚合快照`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length]),
    ),
    aggregations: aggregations(rows),
  }
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function detectAnomalies(rows: EntryRow[]): { rowId: number; message: string }[] {
  const anomalies: { rowId: number; message: string }[] = []
  const tagCounts: Record<string, number> = {}
  for (const row of rows) {
    const tag = String(row['节点标签'] || '')
    tagCounts[tag] = (tagCounts[tag] || 0) + 1
    const children = parseInt(String(row['子节点数'] || '0'), 10)
    if (!isNaN(children) && children > 1000) {
      anomalies.push({ rowId: Number(row.id), message: `${tag}节点包含${children}个子节点，严重DOM膨胀` })
    }
  }
  if (Object.keys(tagCounts).length > 50) {
    anomalies.push({ rowId: 0, message: `DOM标签种类超过50种（${Object.keys(tagCounts).length}种）` })
  }
  return anomalies
}