export function mirrorCanvasX(x, width, mirrored) {
  return mirrored ? width - x : x;
}

export function mirrorNdcX(ndcX, mirrored) {
  return mirrored ? -ndcX : ndcX;
}

export function applyMirrorClass(canvasEl, mirrored) {
  if (!canvasEl) return;
  canvasEl.classList.toggle('mirrored-gl', Boolean(mirrored));
}

export function toLogicalPointer(clientX, clientY, rect, mirrored) {
  const rawX = clientX - rect.left;
  const rawY = clientY - rect.top;
  const x = mirrored ? rect.width - rawX : rawX;
  return {
    rawX,
    rawY,
    logicalX: x,
    logicalY: rawY,
    ndcX: (x / rect.width) * 2 - 1,
    ndcY: -(rawY / rect.height) * 2 + 1,
  };
}
