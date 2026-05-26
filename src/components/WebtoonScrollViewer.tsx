import { FlashList, type FlashListRef, type ListRenderItemInfo } from "@shopify/flash-list";
import { Image } from "expo-image";
import { useEffect, useMemo, useRef } from "react";
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, Pressable, StyleSheet } from "react-native";

import type { ComicPage, ReaderSettings, SeekRequest } from "../types/reader";
import { estimateWebtoonOffset, pageIndexFromOffset, scaledImageHeight } from "../utils/pageMath";

type Props = {
  pages: ComicPage[];
  settings: ReaderSettings;
  backgroundColor: string;
  currentPageIndex: number;
  initialScrollOffset: number;
  seekRequest: SeekRequest;
  onPageChange: (pageIndex: number, scrollOffset?: number) => void;
  onTapCanvas: () => void;
};

const screenWidth = Dimensions.get("window").width;
const autoScrollIntervalMs = 32;
const autoScrollStep = 1.2;

export function WebtoonScrollViewer({
  pages,
  settings,
  backgroundColor,
  initialScrollOffset,
  seekRequest,
  onPageChange,
  onTapCanvas
}: Props) {
  const listRef = useRef<FlashListRef<ComicPage>>(null);
  const latestOffsetRef = useRef(initialScrollOffset);
  const data = useMemo(() => pages, [pages]);

  useEffect(() => {
    const offset =
      seekRequest.scrollOffset ?? estimateWebtoonOffset(pages, seekRequest.pageIndex, screenWidth);
    listRef.current?.scrollToOffset({ offset, animated: seekRequest.id > 0 });
  }, [pages, seekRequest.id, seekRequest.pageIndex, seekRequest.scrollOffset]);

  useEffect(() => {
    if (!settings.autoScroll) {
      return;
    }

    const timer = setInterval(() => {
      const nextOffset = latestOffsetRef.current + autoScrollStep;
      latestOffsetRef.current = nextOffset;
      listRef.current?.scrollToOffset({ offset: nextOffset, animated: false });
    }, autoScrollIntervalMs);

    return () => clearInterval(timer);
  }, [settings.autoScroll]);

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const offset = event.nativeEvent.contentOffset.y;
    latestOffsetRef.current = offset;
    const pageIndex = pageIndexFromOffset(pages, offset, screenWidth);
    onPageChange(pageIndex, offset);
  }

  function renderItem({ item }: ListRenderItemInfo<ComicPage>) {
    const height = scaledImageHeight(item, screenWidth);
    return (
      <Pressable onPress={onTapCanvas}>
        <Image
          source={{ uri: item.uri }}
          style={[styles.image, { width: screenWidth, height }]}
          contentFit="fill"
          transition={120}
        />
      </Pressable>
    );
  }

  return (
    <FlashList
      ref={listRef}
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      scrollEventThrottle={80}
      onScroll={handleScroll}
      contentContainerStyle={{ backgroundColor }}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    alignSelf: "center"
  }
});
