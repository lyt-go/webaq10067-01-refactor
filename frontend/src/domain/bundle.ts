import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'bundle'
export const ENTITY = '资源捆包'
export const NAME = '资源捆包'
export const OPERATION_TERM = "确认捆包"
export const FIELDS = ["捆包名称", "文件数量", "总体积", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["捆包名称", "文件数量", "总体积"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认捆包": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const fileCount = parseInt((values['文件数量'] || '').trim(), 10)
  if (isNaN(fileCount) || fileCount < 1) {
    warnings.push('文件数量必须为不小于1的整数')
  }
  if (fileCount > 10000) {
    warnings.push('文件数量超过10000，请确认数据')
  }
  const volume = (values['总体积'] || '').trim()
  if (volume && !/(\d+)\s*(KB|MB|GB|bytes?)/i.test(volume)) {
    warnings.push('总体积请包含单位，如 2.5MB')
  }
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^BUND-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为BUND-XXXX')
  }
  const bundles = listRows(MODULE)
  if (registeredId && bundles.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const bundleName = (values['捆包名称'] || '').trim()
  if (bundleName) {
    const chunks = listRows('chunk')
    const relatedChunks = chunks.filter(row => String(row['所属捆包'] || '').includes(bundleName))
    if (!relatedChunks.length && chunks.length > 0) {
      issues.push('未找到属于该捆包的拆包分片')
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  const totalFiles = rows.reduce((sum, row) => {
    const count = parseInt(String(row['文件数量'] || '0'), 10)
    return sum + (isNaN(count) ? 0 : count)
  }, 0)
  const confirmed = rows.filter(row => row.status === '已确认').length
  const relatedChunks = listRows('chunk').reduce((count, row) => {
    const chunkBundle = String(row['所属捆包'] || '')
    return count + (rows.some(r => chunkBundle.includes(String(r['捆包名称'] || ''))) ? 1 : 0)
  }, 0)
  const volumeStats = computeVolumeStats(rows)
  return {
    totalFiles,
    avgFilesPerBundle: rows.length ? Math.round(totalFiles / rows.length) : 0,
    confirmedBundles: confirmed,
    relatedChunks,
    totalVolumeMB: volumeStats.totalMB,
    minBundleMB: volumeStats.minMB,
    maxBundleMB: volumeStats.maxMB,
    densityScore: calculateBundleDensity(rows),
  }
}

function parseVolumeMB(volume: string): number {
  const match = volume.match(/([\d.]+)\s*(KB|MB|GB|bytes?)/i)
  if (!match) return 0
  const value = parseFloat(match[1])
  const unit = match[2].toUpperCase()
  const multipliers: Record<string, number> = { BYTES: 1e-6, KB: 0.001, MB: 1, GB: 1000 }
  return value * (multipliers[unit] || 0)
}

function computeVolumeStats(rows: EntryRow[]) {
  let totalMB = 0
  let minMB = Infinity
  let maxMB = 0
  for (const row of rows) {
    const mb = parseVolumeMB(String(row['总体积'] || '0'))
    totalMB += mb
    if (mb < minMB) minMB = mb
    if (mb > maxMB) maxMB = mb
  }
  return { totalMB: Math.round(totalMB * 100) / 100, minMB: minMB === Infinity ? 0 : minMB, maxMB }
}

function calculateBundleDensity(rows: EntryRow[]): number {
  if (!rows.length) return 0
  const confirmed = rows.filter(row => row.status === '已确认').length
  const totalFiles = rows.reduce((sum, row) => {
    const count = parseInt(String(row['文件数量'] || '0'), 10)
    return sum + (isNaN(count) ? 0 : count)
  }, 0)
  const ratio = rows.length ? confirmed / rows.length : 0
  const fileFactor = Math.min(1, totalFiles / 100)
  return Math.round((ratio * 60 + fileFactor * 40) * 100) / 100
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

export function compareBundles(a: EntryRow[], b: EntryRow[]) {
  const aAgg = aggregations(a)
  const bAgg = aggregations(b)
  return {
    before: aAgg,
    after: bAgg,
    volumeChange: bAgg.totalVolumeMB - aAgg.totalVolumeMB,
    fileCountChange: bAgg.totalFiles - aAgg.totalFiles,
  }
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function detectAnomalies(rows: EntryRow[]): { rowId: number; message: string }[] {
  const anomalies: { rowId: number; message: string }[] = []
  for (const row of rows) {
    const count = parseInt(String(row['文件数量'] || '0'), 10)
    if (count === 0) {
      anomalies.push({ rowId: Number(row.id), message: `捆包${row['捆包名称']}文件数量为0` })
    }
    const mb = parseVolumeMB(String(row['总体积'] || ''))
    if (mb === 0) {
      anomalies.push({ rowId: Number(row.id), message: `捆包${row['捆包名称']}总体积计算异常` })
    }
  }
  return anomalies
}