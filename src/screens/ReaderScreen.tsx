import { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PageFlipViewer } from "../components/PageFlipViewer";
import { ReaderBottomBar } from "../components/ReaderBottomBar";
import { ReaderTopBar } from "../components/ReaderTopBar";
import { WebtoonScrollViewer } from "../components/WebtoonScrollViewer";
import { demoComic } from "../data/demoComic";
import { useReaderState } from "../hooks/useReaderState";
import type { SeekRequest } from "../types/reader";
import { clampPageIndex } from "../utils/pageMath";
import { backgroundColors, chrome } from "../utils/theme";

export function ReaderScreen() {
  const insets = useSafeAreaInsets();
  const comic = demoComic;
  const pageCount = comic.pages.length;
  const {
    settings,
    progress,
    bookmarks,
    isReady,
    updateSettings,
    updateProgress,
    toggleBookmark
  } = useReaderState(comic.id, pageCount);

  const [chromeVisible, setChromeVisible] = useState(true);
  const [pageIndex, setPageIndex] = useState(progress.pageIndex);
  const [scrollOffset, setScrollOffset] = useState(progress.scrollOffset);
  const [seekRequest, setSeekRequest] = useState<SeekRequest>({
    id: 0,
    pageIndex: progress.pageIndex,
    scrollOffset: progress.scrollOffset
  });
  const restoredRef = useRef(false);

  const backgroundColor = backgroundColors[settings.backgroundTone];

  useEffect(() => {
    if (!isReady || restoredRef.current) {
      return;
    }

    restoredRef.current = true;
    setPageIndex(progress.pageIndex);
    setScrollOffset(progress.scrollOffset);
    setSeekRequest((current) => ({
      id: current.id + 1,
      pageIndex: progress.pageIndex,
      scrollOffset: progress.scrollOffset
    }));
  }, [isReady, progress.pageIndex, progress.scrollOffset]);

  const handlePageChange = useCallback(
    (nextPageIndex: number, nextScrollOffset = 0) => {
      const safeIndex = clampPageIndex(nextPageIndex, pageCount);
      setPageIndex(safeIndex);
      setScrollOffset(nextScrollOffset);
      updateProgress(safeIndex, nextScrollOffset);
    },
    [pageCount, updateProgress]
  );

  const handleSeek = useCallback(
    (targetPageIndex: number, targetScrollOffset?: number) => {
      const safeIndex = clampPageIndex(targetPageIndex, pageCount);
      setPageIndex(safeIndex);
      setScrollOffset(targetScrollOffset ?? 0);
      setSeekRequest((current) => ({
        id: current.id + 1,
        pageIndex: safeIndex,
        scrollOffset: targetScrollOffset
      }));
      updateProgress(safeIndex, targetScrollOffset ?? 0);
    },
    [pageCount, updateProgress]
  );

  if (!isReady) {
    return (
      <View style={[styles.loading, { backgroundColor }]}>
        <ActivityIndicator color={chrome.accent} />
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor, paddingTop: insets.top }]}>
      {chromeVisible ? (
        <ReaderTopBar
          title={comic.title}
          settings={settings}
          pageIndex={pageIndex}
          pageCount={pageCount}
          bookmarks={bookmarks}
          onSettingsChange={updateSettings}
          onToggleBookmark={() => toggleBookmark(pageIndex, scrollOffset)}
        />
      ) : null}

      <View style={styles.viewer}>
        {settings.viewerMode === "webtoon" ? (
          <WebtoonScrollViewer
            pages={comic.pages}
            settings={settings}
            backgroundColor={backgroundColor}
            currentPageIndex={pageIndex}
            initialScrollOffset={progress.scrollOffset}
            seekRequest={seekRequest}
            onPageChange={handlePageChange}
            onTapCanvas={() => setChromeVisible((visible) => !visible)}
          />
        ) : (
          <PageFlipViewer
            pages={comic.pages}
            settings={settings}
            backgroundColor={backgroundColor}
            currentPageIndex={pageIndex}
            seekRequest={seekRequest}
            onPageChange={handlePageChange}
            onTapCanvas={() => setChromeVisible((visible) => !visible)}
          />
        )}
      </View>

      {chromeVisible ? (
        <View style={{ paddingBottom: insets.bottom }}>
          <ReaderBottomBar
            pageIndex={pageIndex}
            pageCount={pageCount}
            bookmarks={bookmarks}
            onSeek={handleSeek}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1
  },
  viewer: {
    flex: 1
  },
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  }
});
