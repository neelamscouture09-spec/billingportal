export function returnReceiptNumber(batchId: string) {
  return "RET-" + batchId.slice(0, 8).toUpperCase();
}
