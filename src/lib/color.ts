export function colorToHex(color: string): string | null {
  const canvas = document.createElement("canvas")
  const context = canvas.getContext("2d")
  if (!context) return null

  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  return Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3))
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")
}
