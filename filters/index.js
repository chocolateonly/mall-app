/**
 * 金额转换（分->元）
 * 100 => 1
 * @param {number} num
 */
export function moneyFormatter(num) {
  return (isNaN(num) ? 0.00 : parseFloat((num / 100).toFixed(2)))
}

/**
 * 时间格式化
 * @param {string} datetime - ISO格式的时间字符串
 */
export function datetimeFormatter(datetime) {
  if (!datetime) return '';
  
  // 创建日期对象
  const date = new Date(datetime);
  
  // 检查日期是否有效
  if (isNaN(date.getTime())) return datetime;
  
  // 格式化为 YYYY-MM-DD HH:mm:ss 格式
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}