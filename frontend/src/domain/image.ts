import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'

export const MODULE = 'image'
export const ENTITY = '图片加载'
export const NAME = '图片加载'
export const OPERATION_TERM = "确认图片"
export const FIELDS = ["图片路径", "原始尺寸", "压缩比", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["图片路径", "原始尺寸", "压缩比"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认图片": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  const missing = REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
  const warnings: string[] = []
  const size = (values['原始尺寸'] || '').trim()
  if (size && !/^\d+x\d+$/.test(size) && !/\d+\s*(KB|MB)/i.test(size)) {
    warnings.push('原始尺寸格式应为WxH或文件体积(如200KB)')
  }
  const ratio = parseFloat((values['压缩比'] || '').trim())
  if (isNaN(ratio) || ratio < 0 || ratio > 1) {
    warnings.push('压缩比应在0到1之间')
  }
  if (!isNaN(ratio) && ratio > 0.9) {
    warnings.push('压缩比接近100%（几乎未压缩）')
  }
  const registeredId = (values['登记编号'] || '').trim()
  if (registeredId && !/^IMAG-\d{4}$/.test(registeredId)) {
    warnings.push('登记编号格式应为IMAG-XXXX')
  }
  const rows = listRows(MODULE)
  if (registeredId && rows.some(row => row['登记编号'] === registeredId)) {
    warnings.push(`登记编号 ${registeredId} 已被使用`)
  }
  return missing.length ? missing : warnings
}

export function validateCrossModule(values: Record<string, string>): string[] {
  const issues: string[] = []
  const imagePath = (values['图片路径'] || '').trim()
  if (imagePath) {
    const prefetches = listRows('prefetch')
    if (prefetches.length && !prefetches.some(row => String(row['目标路径'] || '').includes(imagePath))) {
      issues.push('该图片路径在预加载项模块中未找到')
    }
    const waterfalls = listRows('waterfall')
    if (waterfalls.length && !waterfalls.some(row => String(row['资源路径'] || '').includes(imagePath))) {
      issues.push('该图片路径在加载时序模块中未找到')
    }
  }
  return issues
}

export function aggregations(rows: EntryRow[]) {
  let totalCompressionSaved = 0
  const confirmed = rows.filter(row => row.status === '已确认').length
  const formats: Record<string, number> = {}
  for (const row of rows) {
    const path = String(row['图片路径'] || '')
    const ext = path.split('.').pop()?.toLowerCase() || 'other'
    formats[ext] = (formats[ext] || 0) + 1
    const ratio = parseFloat(String(row['压缩比'] || '0'))
    totalCompressionSaved += isNaN(ratio) ? 0 : (1 - ratio)
  }
  const unoptimized = rows.filter(row => {
    const ratio = parseFloat(String(row['压缩比'] || '0'))
    return !isNaN(ratio) && ratio > 0.8
  }).length
  return {
    confirmedImages: confirmed,
    totalCompressionGain: Math.round(totalCompressionSaved * 100) / 100,
    unoptimizedCount: unoptimized,
    formatDistribution: formats,
    uniqueImages: new Set(rows.map(row => String(row['图片路径'] || ''))).size,
    avgCompressionRatio: rows.length ? 1 - Math.round(totalCompressionSaved / rows.length * 100) / 100 : 0,
    imageOptimizationScore: calcImageScore(rows),
  }
}

function calcImageScore(rows: EntryRow[]): number {
  if (!rows.length) return 0
  let totalRatio = 0
  const confirmed = rows.filter(row => row.status === '已确认').length
  for (const row of rows) {
    const ratio = parseFloat(String(row['压缩比'] || '0'))
    totalRatio += isNaN(ratio) ? 0 : ratio
  }
  const avgRatio = totalRatio / rows.length
  const compressionScore = Math.max(0, (1 - avgRatio) * 80)
  const statusScore = rows.length ? confirmed / rows.length * 20 : 0
  return Math.round(compressionScore + statusScore)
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
    const ratio = parseFloat(String(row['压缩比'] || '0'))
    if (!isNaN(ratio) && ratio > 0.95) {
      anomalies.push({ rowId: Number(row.id), message: `${row['图片路径']}压缩比>95%，几乎未优化` })
    }
  }
  return anomalies
}