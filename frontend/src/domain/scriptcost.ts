import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'scriptcost'
export const ENTITY = '脚本开销'
export const NAME = '脚本开销'
export const OPERATION_TERM = "确认开销"
export const FIELDS = ["脚本路径", "解析耗时", "执行耗时", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["脚本路径", "解析耗时", "执行耗时"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认开销": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const scriptPath = (values['脚本路径'] || '').trim()
  if (scriptPath && !scriptPath.startsWith('/') && !/^https?:\/\//.test(scriptPath)) {
    warnings.push('脚本路径应以"/"或"http"开头')
  }
  const parseCost = parseInt((values['解析耗时'] || '').trim(), 10)
  const execCost = parseInt((values['执行耗时'] || '').trim(), 10)
  if (isNaN(parseCost) || parseCost < 0) warnings.push('解析耗时必须为非负整数')
  if (isNaN(execCost) || execCost < 0) warnings.push('执行耗时必须为非负整数')
  if (!isNaN(parseCost) && !isNaN(execCost) && execCost < parseCost * 0.1) {
    warnings.push('执行耗时远小于解析耗时，可能存在缓存预热')
  }
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^SCRI-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为SCRI-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const scriptPath = (values['脚本路径'] || '').trim()
  if (scriptPath) {
    const thirdParties = listRows('thirdparty')
    if (thirdParties.length && !thirdParties.some(row => String(row['脚本来源'] || '').includes(scriptPath))) {
      issues.push('该脚本路径未在三方脚本模块中登记')
    }
    const bundles = listRows('bundle')
    if (bundles.length && !bundles.some(row => {
      const name = String(row['捆包名称'] || '')
      return name && scriptPath.includes(name)
    })) {
      issues.push('该脚本路径未关联任何已知资源捆包')
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  let totalParse = 0
  let totalExec = 0
  for (const row of rows) {
    const parse = parseInt(String(row['解析耗时'] || '0'), 10)
    const exec = parseInt(String(row['执行耗时'] || '0'), 10)
    totalParse += isNaN(parse) ? 0 : parse
    totalExec += isNaN(exec) ? 0 : exec
  }
  const confirmed = rows.filter(row => row.status === '已确认').length
  const blockedScripts = rows.filter(row => {
    const total = parseInt(String(row['解析耗时'] || '0'), 10) + parseInt(String(row['执行耗时'] || '0'), 10)
    return !isNaN(total) && total > 1000
  }).length
  return {
    totalParseMs: totalParse,
    totalExecMs: totalExec,
    totalCostMs: totalParse + totalExec,
    avgParseMs: rows.length ? Math.round(totalParse / rows.length) : 0,
    avgExecMs: rows.length ? Math.round(totalExec / rows.length) : 0,
    confirmedCostItems: confirmed,
    blockedScripts,
    parseToExecRatio: totalExec ? Math.round(totalParse / totalExec * 100) / 100 : 0,
    costScore: calcScriptCostScore(rows),
  }
}

function calcScriptCostScore(rows: EntryRow[]): number {
  if (!rows.length) return 0
  let totalCost = 0
  for (const row of rows) {
    const parse = parseInt(String(row['解析耗时'] || '0'), 10)
    const exec = parseInt(String(row['执行耗时'] || '0'), 10)
    totalCost += isNaN(parse) ? 0 : parse
    totalCost += isNaN(exec) ? 0 : exec
  }
  const avgCost = totalCost / rows.length
  return Math.round(Math.max(0, 100 - avgCost / 5))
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
  const paths = new Map<string, number>()
  for (const row of rows) {
    const path = String(row['脚本路径'] || '')
    paths.set(path, (paths.get(path) || 0) + 1)
    const parse = parseInt(String(row['解析耗时'] || '0'), 10)
    const exec = parseInt(String(row['执行耗时'] || '0'), 10)
    if (!isNaN(parse) && !isNaN(exec)) {
      if (exec === 0 && parse > 100) {
        anomalies.push({ rowId: Number(row.id), message: `${path}有解析耗时但无执行耗时，疑似被拦截` })
      }
    }
  }
  for (const [path, count] of paths) {
    if (count > 1) {
      anomalies.push({ rowId: 0, message: `脚本路径${path}存在${count}条重复记录` })
    }
  }
  return anomalies
}