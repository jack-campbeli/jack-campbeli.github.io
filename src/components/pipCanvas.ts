// Keep whole tiles at 2x and above. At 1x, halve each tile to smooth
// the outline. Firefox applies a second filter during the idle rotation.
export function preparePipCanvas(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  columns: number,
  rows: number,
  singleFrame = false,
) {
  const tileWidth = image.naturalWidth / columns
  const tileHeight = image.naturalHeight / rows
  const scale = Math.min(1, window.devicePixelRatio / 2)
  const width = Math.round(tileWidth * scale)
  const height = Math.round(tileHeight * scale)
  context.canvas.width = singleFrame ? width : width * columns
  context.canvas.height = singleFrame ? height : height * rows
  context.imageSmoothingQuality = 'high'
  return { tileWidth, tileHeight, width, height }
}
