import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'paint'
export const ENTITY = '绘制事件'
export const NAME = '绘制事件'
export const OPERATION_TERM = "记录事件"
export const FIELDS = ["事件类型", "涉及元素", "发生时刻", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["事件类型", "涉及元素", "发生时刻"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"记录事件": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

const VALID_EVENT_TYPES = ['FP', 'FCP', 'LCP', 'FMP', 'TTI', 'INP', 'layout', 'paint', 'composite', 'style', 'measure']

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const eventType = (values['事件类型'] || '').trim()
  if (eventType && !VALID_EVENT_TYPES.includes(eventType)) {
    warnings.push(`事件类型应为标准Web Vitals指标之一（${VALID_EVENT_TYPES.slice(0, 6).join(',')}等）`)
  }
  const timestamp = (values['发生时刻'] || '').trim()
  if (timestamp && !/\d{4}-\d{2}-\d{2}/.test(timestamp) && !/\d+/.test(timestamp)) {
    warnings.push('发生时刻格式异常，应为日期时间格式')
  }
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^PAIN-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为PAIN-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const element = (values['涉及元素'] || '').trim()
  if (element) {
    const domNodes = listRows('dom')
    if (domNodes.length && !domNodes.some(row => String(row['节点标签'] || '').includes(element))) {
      issues.push(`涉及元素"${element}"在DOM节点模块中未找到`)
    }
    const layouts = listRows('layout')
    if (layouts.length && layouts.some(row => String(row['触发元素'] || '').includes(element))) {
      issues.push(`涉及元素"${element}"与布局偏移模块中的触发元素重叠`)
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  const eventCounts: Record<string, number> = {}
  for (const row of rows) {
    const type = String(row['事件类型'] || 'unknown')
    eventCounts[type] = (eventCounts[type] || 0) + 1
  }
  const confirmed = rows.filter(row => row.status === '已确认').length
  const criticalEvents = rows.filter(row => ['LCP', 'FCP', 'INP'].includes(String(row['事件类型'] || ''))).length
  return {
    confirmedEvents: confirmed,
    eventTypeDistribution: eventCounts,
    criticalEvents,
    uniqueElements: new Set(rows.map(row => String(row['涉及元素'] || ''))).size,
    paintHealthScore: calcPaintHealth(rows),
  }
}

function calcPaintHealth(rows: EntryRow[]): number {
  if (!rows.length) return 0
  const hasLCP = rows.some(row => String(row['事件类型']) === 'LCP')
  const hasFCP = rows.some(row => String(row['事件类型']) === 'FCP')
  const confirmed = rows.filter(row => row.status === '已确认').length
  let score = 30 + (hasLCP ? 30 : 0) + (hasFCP ? 20 : 0)
  score += (confirmed / rows.length) * 20
  return Math.round(Math.min(100, score))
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
  if (!rows.some(row => String(row['事件类型']) === 'LCP')) {
    anomalies.push({ rowId: 0, message: '缺少LCP（最大内容绘制）事件记录' })
  }
  for (const row of rows) {
    const eventType = String(row['事件类型'] || '')
    if (!VALID_EVENT_TYPES.includes(eventType)) {
      anomalies.push({ rowId: Number(row.id), message: `事件类型"${eventType}"非标准指标` })
    }
  }
  return anomalies
}