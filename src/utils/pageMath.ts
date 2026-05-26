import type { ComicPage } from "../types/reader";

export function clampPageIndex(index: number, pageCount: number): number {
  if (pageCount <= 0) {
    return 0;
  }

  return Math.min(Math.max(Math.round(index), 0), pageCount - 1);
}

export function pageNumberToIndex(pageNumber: number, pageCount: number): number {
  return clampPageIndex(pageNumber - 1, pageCount);
}

export function pageIndexToNumber(index: number): number {
  return index + 1;
}

export function progressPercent(index: number, pageCount: number): number {
  if (pageCount <= 1) {
    return pageCount === 1 ? 100 : 0;
  }

  return Math.round((clampPageIndex(index, pageCount) / (pageCount - 1)) * 100);
}

export function scaledImageHeight(page: ComicPage, containerWidth: number): number {
  if (page.width <= 0 || page.height <= 0 || containerWidth <= 0) {
    return 0;
  }

  return Math.round((containerWidth / page.width) * page.height);
}

export function estimateWebtoonOffset(
  pages: ComicPage[],
  targetPageIndex: number,
  containerWidth: number,
  gap = 0
): number {
  const safeIndex = clampPageIndex(targetPageIndex, pages.length);

  return pages.slice(0, safeIndex).reduce((offset, page) => {
    return offset + scaledImageHeight(page, containerWidth) + gap;
  }, 0);
}

export function pageIndexFromOffset(
  pages: ComicPage[],
  offset: number,
  containerWidth: number,
  gap = 0
): number {
  if (pages.length === 0) {
    return 0;
  }

  let cursor = 0;
  for (let index = 0; index < pages.length; index += 1) {
    const pageHeight = scaledImageHeight(pages[index], containerWidth) + gap;
    if (offset < cursor + pageHeight * 0.6) {
      return index;
    }
    cursor += pageHeight;
  }

  return pages.length - 1;
}
