import { describe, expect, it } from "vitest";

import {
  clampPageIndex,
  estimateWebtoonOffset,
  pageIndexFromOffset,
  pageIndexToNumber,
  pageNumberToIndex,
  progressPercent,
  scaledImageHeight
} from "../src/utils/pageMath";
import type { ComicPage } from "../src/types/reader";

const pages: ComicPage[] = [
  { id: "1", uri: "one", width: 1000, height: 2000 },
  { id: "2", uri: "two", width: 1000, height: 1000 },
  { id: "3", uri: "three", width: 1000, height: 1500 }
];

describe("pageMath", () => {
  it("clamps page indexes inside the available range", () => {
    expect(clampPageIndex(-5, 10)).toBe(0);
    expect(clampPageIndex(5, 10)).toBe(5);
    expect(clampPageIndex(50, 10)).toBe(9);
  });

  it("converts page numbers and indexes", () => {
    expect(pageNumberToIndex(1, 6)).toBe(0);
    expect(pageNumberToIndex(8, 6)).toBe(5);
    expect(pageIndexToNumber(4)).toBe(5);
  });

  it("calculates reading progress", () => {
    expect(progressPercent(0, 5)).toBe(0);
    expect(progressPercent(2, 5)).toBe(50);
    expect(progressPercent(4, 5)).toBe(100);
  });

  it("keeps long webtoon images proportional", () => {
    expect(scaledImageHeight(pages[0], 500)).toBe(1000);
    expect(scaledImageHeight(pages[1], 500)).toBe(500);
  });

  it("estimates webtoon offsets by accumulated image heights", () => {
    expect(estimateWebtoonOffset(pages, 2, 500)).toBe(1500);
  });

  it("maps scroll offsets back to page indexes", () => {
    expect(pageIndexFromOffset(pages, 0, 500)).toBe(0);
    expect(pageIndexFromOffset(pages, 1100, 500)).toBe(1);
    expect(pageIndexFromOffset(pages, 1800, 500)).toBe(2);
  });
});
