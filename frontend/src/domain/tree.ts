import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'tree'
export const ENTITY = '摇树结果'
export const NAME = '摇树结果'
export const OPERATION_TERM = "确认摇树"
export const FIELDS = ["入口模块", "移除导出", "回收体积", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["入口模块", "移除导出", "回收体积"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认摇树": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const removed = parseInt((values['移除导出'] || '').trim(), 10)
  if (isNaN(removed) || removed < 0) warnings.push('移除导出必须为非负整数')
  const saved = (values['回收体积'] || '').trim()
  if (saved && !/(\d+)\s*(KB|MB|bytes?)/i.test(saved)) {
    warnings.push('回收体积请包含单位，如 42KB')
  }
  if (removed === 0) warnings.push('移除导出为0，摇树未产生效果')
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^TREE-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为TREE-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const entryModule = (values['入口模块'] || '').trim()
  if (entryModule) {
    const bundles = listRows('bundle')
    if (bundles.length && !bundles.some(row => {
      const name = String(row['捆包名称'] || '')
      return name && entryModule.includes(name)
    })) {
      issues.push(`入口模块"${entryModule}"未在资源捆包中注册`)
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  let totalSavedKB = 0
  let totalRemoved = 0
  for (const row of rows) {
    const removed = parseInt(String(row['移除导出'] || '0'), 10)
    totalRemoved += isNaN(removed) ? 0 : removed
    const saved = String(row['回收体积'] || '')
    totalSavedKB += parseSavedKB(saved)
  }
  const confirmed = rows.filter(row => row.status === '已确认').length
  return {
    totalRemovedExports: totalRemoved,
    totalReclaimedKB: Math.round(totalSavedKB * 100) / 100,
    totalReclaimedMB: Math.round(totalSavedKB / 1024 * 100) / 100,
    confirmedTrees: confirmed,
    avgRemovedPerTree: rows.length ? Math.round(totalRemoved / rows.length) : 0,
    uniqueEntries: new Set(rows.map(row => String(row['入口模块'] || ''))).size,
    treeShakingScore: calcTreeShakingScore(rows),
  }
}

function parseSavedKB(saved: string): number {
  const match = saved.match(/([\d.]+)\s*(KB|MB|bytes?)/i)
  if (!match) return 0
  const value = parseFloat(match[1])
  const unit = match[2].toUpperCase()
  return unit === 'MB' ? value * 1024 : unit === 'BYTES' ? value / 1024 : value
}

function calcTreeShakingScore(rows: EntryRow[]): number {
  if (!rows.length) return 0
  let totalRemoved = 0
  let totalSaved = 0
  for (const row of rows) {
    const removed = parseInt(String(row['移除导出'] || '0'), 10)
    totalRemoved += isNaN(removed) ? 0 : removed
    totalSaved += parseSavedKB(String(row['回收体积'] || ''))
  }
  const confirmed = rows.filter(row => row.status === '已确认').length
  const removalScore = Math.min(100, totalRemoved * 2)
  const savedScore = Math.min(100, totalSaved / 10)
  return Math.round((removalScore * 0.4 + savedScore * 0.4 + (confirmed / rows.length * 20)))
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
    const removed = parseInt(String(row['移除导出'] || '0'), 10)
    if (!isNaN(removed) && removed > 500) {
      anomalies.push({ rowId: Number(row.id), message: `入口${row['入口模块']}移除${removed}个导出，远超正常范围` })
    }
  }
  return anomalies
}