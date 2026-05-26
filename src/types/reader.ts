export type ViewerMode = "page" | "webtoon";
export type ReadingDirection = "ltr" | "rtl";
export type FitMode = "width" | "contain";
export type BackgroundTone = "black" | "charcoal" | "paper" | "white";

export type ComicPage = {
  id: string;
  uri: string;
  width: number;
  height: number;
};

export type Comic = {
  id: string;
  title: string;
  pages: ComicPage[];
};

export type ReaderSettings = {
  viewerMode: ViewerMode;
  direction: ReadingDirection;
  fitMode: FitMode;
  backgroundTone: BackgroundTone;
  autoScroll: boolean;
  rotationLocked: boolean;
};

export type ReaderProgress = {
  pageIndex: number;
  scrollOffset: number;
  updatedAt: number;
};

export type Bookmark = {
  pageIndex: number;
  scrollOffset: number;
  createdAt: number;
};

export type SeekRequest = {
  id: number;
  pageIndex: number;
  scrollOffset?: number;
};
