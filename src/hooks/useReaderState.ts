import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ScreenOrientation from "expo-screen-orientation";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { Bookmark, ReaderProgress, ReaderSettings } from "../types/reader";
import { clampPageIndex } from "../utils/pageMath";

const defaultSettings: ReaderSettings = {
  viewerMode: "page",
  direction: "ltr",
  fitMode: "width",
  backgroundTone: "black",
  autoScroll: false,
  rotationLocked: false
};

const defaultProgress: ReaderProgress = {
  pageIndex: 0,
  scrollOffset: 0,
  updatedAt: 0
};

function storageKey(comicId: string, suffix: string): string {
  return `reader:${comicId}:${suffix}`;
}

export function useReaderState(comicId: string, pageCount: number) {
  const [settings, setSettings] = useState<ReaderSettings>(defaultSettings);
  const [progress, setProgress] = useState<ReaderProgress>(defaultProgress);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [isReady, setReady] = useState(false);

  const keys = useMemo(
    () => ({
      settings: storageKey(comicId, "settings"),
      progress: storageKey(comicId, "progress"),
      bookmarks: storageKey(comicId, "bookmarks")
    }),
    [comicId]
  );

  useEffect(() => {
    let isMounted = true;

    async function loadState() {
      const [storedSettings, storedProgress, storedBookmarks] = await Promise.all([
        AsyncStorage.getItem(keys.settings),
        AsyncStorage.getItem(keys.progress),
        AsyncStorage.getItem(keys.bookmarks)
      ]);

      if (!isMounted) {
        return;
      }

      if (storedSettings) {
        setSettings({ ...defaultSettings, ...JSON.parse(storedSettings) });
      }

      if (storedProgress) {
        const parsed = JSON.parse(storedProgress) as ReaderProgress;
        setProgress({
          ...defaultProgress,
          ...parsed,
          pageIndex: clampPageIndex(parsed.pageIndex, pageCount)
        });
      }

      if (storedBookmarks) {
        setBookmarks(JSON.parse(storedBookmarks));
      }

      setReady(true);
    }

    loadState().catch(() => setReady(true));

    return () => {
      isMounted = false;
    };
  }, [keys.bookmarks, keys.progress, keys.settings, pageCount]);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    AsyncStorage.setItem(keys.settings, JSON.stringify(settings)).catch(() => undefined);
  }, [isReady, keys.settings, settings]);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    AsyncStorage.setItem(keys.progress, JSON.stringify(progress)).catch(() => undefined);
  }, [isReady, keys.progress, progress]);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    AsyncStorage.setItem(keys.bookmarks, JSON.stringify(bookmarks)).catch(() => undefined);
  }, [bookmarks, isReady, keys.bookmarks]);

  useEffect(() => {
    async function applyOrientation() {
      if (settings.rotationLocked) {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
      } else {
        await ScreenOrientation.unlockAsync();
      }
    }

    applyOrientation().catch(() => undefined);
  }, [settings.rotationLocked]);

  const updateSettings = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings((current) => ({ ...current, ...patch }));
  }, []);

  const updateProgress = useCallback(
    (pageIndex: number, scrollOffset = 0) => {
      setProgress({
        pageIndex: clampPageIndex(pageIndex, pageCount),
        scrollOffset,
        updatedAt: Date.now()
      });
    },
    [pageCount]
  );

  const toggleBookmark = useCallback(
    (pageIndex: number, scrollOffset: number) => {
      const safeIndex = clampPageIndex(pageIndex, pageCount);
      setBookmarks((current) => {
        const exists = current.some((bookmark) => bookmark.pageIndex === safeIndex);
        if (exists) {
          return current.filter((bookmark) => bookmark.pageIndex !== safeIndex);
        }

        return [...current, { pageIndex: safeIndex, scrollOffset, createdAt: Date.now() }].sort(
          (a, b) => a.pageIndex - b.pageIndex
        );
      });
    },
    [pageCount]
  );

  return {
    settings,
    progress,
    bookmarks,
    isReady,
    updateSettings,
    updateProgress,
    toggleBookmark
  };
}
