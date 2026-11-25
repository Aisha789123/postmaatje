export function fileRetentionDays(): number {
  return Number(process.env.FILE_RETENTION_DAYS) || 30;
}
