export function stepIndex(length: number, index: number, key: string): number | undefined {
  if (length <= 0) return undefined
  if (key === "Home") return 0
  if (key === "End") return length - 1
  if (key === "ArrowDown" || key === "ArrowRight") return (Math.max(index, 0) + 1) % length
  if (key === "ArrowUp" || key === "ArrowLeft") return (Math.max(index, 0) - 1 + length) % length
  return undefined
}
