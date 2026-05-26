import PagerView from "react-native-pager-view";
import { StyleSheet, Pressable, View } from "react-native";
import { useEffect, useRef } from "react";

import type { ComicPage, ReaderSettings, SeekRequest } from "../types/reader";
import { PageImage } from "./PageImage";

type Props = {
  pages: ComicPage[];
  settings: ReaderSettings;
  backgroundColor: string;
  currentPageIndex: number;
  seekRequest: SeekRequest;
  onPageChange: (pageIndex: number, scrollOffset?: number) => void;
  onTapCanvas: () => void;
};

export function PageFlipViewer({
  pages,
  settings,
  backgroundColor,
  currentPageIndex,
  seekRequest,
  onPageChange,
  onTapCanvas
}: Props) {
  const pagerRef = useRef<PagerView>(null);
  const orderedPages = settings.direction === "rtl" ? [...pages].reverse() : pages;

  function visualIndexToPageIndex(visualIndex: number) {
    return settings.direction === "rtl" ? pages.length - 1 - visualIndex : visualIndex;
  }

  function pageIndexToVisualIndex(pageIndex: number) {
    return settings.direction === "rtl" ? pages.length - 1 - pageIndex : pageIndex;
  }

  useEffect(() => {
    pagerRef.current?.setPageWithoutAnimation(pageIndexToVisualIndex(seekRequest.pageIndex));
  }, [seekRequest.id]);

  return (
    <PagerView
      ref={pagerRef}
      style={[styles.pager, { backgroundColor }]}
      initialPage={pageIndexToVisualIndex(currentPageIndex)}
      onPageSelected={(event) => onPageChange(visualIndexToPageIndex(event.nativeEvent.position), 0)}
    >
      {orderedPages.map((page) => (
        <View key={page.id} style={styles.page}>
          <Pressable onPress={onTapCanvas} style={styles.touchArea}>
            <PageImage page={page} fitMode={settings.fitMode} backgroundColor={backgroundColor} />
          </Pressable>
        </View>
      ))}
    </PagerView>
  );
}

const styles = StyleSheet.create({
  pager: {
    flex: 1
  },
  page: {
    flex: 1
  },
  touchArea: {
    flex: 1
  }
});
