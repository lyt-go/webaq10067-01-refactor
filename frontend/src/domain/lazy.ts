import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'lazy'
export const ENTITY = '懒加载项'
export const NAME = '懒加载项'
export const OPERATION_TERM = "确认懒载"
export const FIELDS = ["组件路径", "可见阈值", "触发滚动", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["组件路径", "可见阈值", "触发滚动"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认懒载": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const threshold = parseFloat((values['可见阈值'] || '').trim())
  if (isNaN(threshold) || threshold < 0 || threshold > 1) {
    warnings.push('可见阈值应在0到1之间')
  }
  const scroll = parseInt((values['触发滚动'] || '').trim(), 10)
  if (isNaN(scroll) || scroll < 0) warnings.push('触发滚动像素必须为非负整数')
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^LAZY-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为LAZY-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const componentPath = (values['组件路径'] || '').trim()
  if (componentPath) {
    const bundles = listRows('bundle')
    if (bundles.length && !bundles.some(row => {
      const name = String(row['捆包名称'] || '')
      return name && componentPath.includes(name)
    })) {
      issues.push('该组件路径未在资源捆包中注册')
    }
    const prefetches = listRows('prefetch')
    if (prefetches.length && prefetches.some(row => String(row['目标路径'] || '').includes(componentPath))) {
      issues.push('该组件路径已在预加载项中，可能存在重复加载')
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  const thresholds = rows.map(row => parseFloat(String(row['可见阈值'] || '0'))).filter(v => !isNaN(v))
  const confirmed = rows.filter(row => row.status === '已确认').length
  const lazyScrolls = rows.map(row => parseInt(String(row['触发滚动'] || '0'), 10)).filter(v => !isNaN(v))
  return {
    confirmedLazyItems: confirmed,
    avgThreshold: thresholds.length ? Math.round(thresholds.reduce((a, b) => a + b, 0) / thresholds.length * 100) / 100 : 0,
    uniqueComponents: new Set(rows.map(row => String(row['组件路径'] || ''))).size,
    lazyScore: calcLazyScore(rows),
    avgScrollTrigger: lazyScrolls.length ? Math.round(lazyScrolls.reduce((a, b) => a + b, 0) / lazyScrolls.length) : 0,
  }
}

function calcLazyScore(rows: EntryRow[]): number {
  if (!rows.length) return 0
  const confirmed = rows.filter(row => row.status === '已确认').length
  const thresholds = rows.map(row => parseFloat(String(row['可见阈值'] || '0'))).filter(v => !isNaN(v))
  const avgThreshold = thresholds.length ? thresholds.reduce((a, b) => a + b, 0) / thresholds.length : 1
  return Math.round((confirmed / rows.length * 40 + (1 - avgThreshold) * 60))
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
  for (const row of rows) {
    const threshold = parseFloat(String(row['可见阈值'] || ''))
    if (!isNaN(threshold) && threshold > 0.8) {
      anomalies.push({ rowId: Number(row.id), message: `组件${row['组件路径']}可见阈值>0.8，懒加载触发过晚` })
    }
  }
  return anomalies
}