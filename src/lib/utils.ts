// 通用工具函数

/** 格式化日期为 YYYY-MM-DD */
export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** 长日期：2026 年 8 月 20 日 */
export function formatDateLong(date: Date): string {
  return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

/**
 * 估算中文阅读时长（分钟）
 * 统计中文字符 + 英文单词，按 400 字/分钟
 */
export function readingTime(raw: string): number {
  const text = raw.replace(/```[\s\S]*?```/g, ' ').replace(/[#>*`\-_|[\]]/g, ' ');
  const cjk = (text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  const words = (text.match(/[a-zA-Z0-9]+/g) || []).length;
  const minutes = Math.ceil((cjk + words) / 400);
  return Math.max(1, minutes);
}
