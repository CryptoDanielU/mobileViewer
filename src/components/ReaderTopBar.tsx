import { ScrollView, StyleSheet, Text, View } from "react-native";

import type { Bookmark, ReaderSettings } from "../types/reader";
import { chrome } from "../utils/theme";
import { ReaderButton } from "./ReaderButton";

type Props = {
  title: string;
  settings: ReaderSettings;
  pageIndex: number;
  pageCount: number;
  bookmarks: Bookmark[];
  onSettingsChange: (patch: Partial<ReaderSettings>) => void;
  onToggleBookmark: () => void;
};

const tones: ReaderSettings["backgroundTone"][] = ["black", "charcoal", "paper", "white"];

export function ReaderTopBar({
  title,
  settings,
  pageIndex,
  pageCount,
  bookmarks,
  onSettingsChange,
  onToggleBookmark
}: Props) {
  const bookmarked = bookmarks.some((bookmark) => bookmark.pageIndex === pageIndex);

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.page}>
          {pageIndex + 1}/{pageCount}
        </Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.actions}>
        <ReaderButton
          active={settings.viewerMode === "page"}
          onPress={() => onSettingsChange({ viewerMode: "page" })}
        >
          페이지
        </ReaderButton>
        <ReaderButton
          active={settings.viewerMode === "webtoon"}
          onPress={() => onSettingsChange({ viewerMode: "webtoon" })}
        >
          웹툰
        </ReaderButton>
        <ReaderButton
          active={bookmarked}
          danger={bookmarked}
          onPress={onToggleBookmark}
        >
          {bookmarked ? "책갈피 삭제" : "책갈피"}
        </ReaderButton>
        <ReaderButton
          active={settings.direction === "rtl"}
          onPress={() =>
            onSettingsChange({ direction: settings.direction === "ltr" ? "rtl" : "ltr" })
          }
        >
          {settings.direction === "ltr" ? "좌→우" : "우→좌"}
        </ReaderButton>
        <ReaderButton
          active={settings.fitMode === "contain"}
          onPress={() =>
            onSettingsChange({ fitMode: settings.fitMode === "width" ? "contain" : "width" })
          }
        >
          {settings.fitMode === "width" ? "폭 맞춤" : "전체 맞춤"}
        </ReaderButton>
        <ReaderButton
          active={settings.autoScroll}
          onPress={() => onSettingsChange({ autoScroll: !settings.autoScroll })}
        >
          자동 스크롤
        </ReaderButton>
        <ReaderButton
          active={settings.rotationLocked}
          onPress={() => onSettingsChange({ rotationLocked: !settings.rotationLocked })}
        >
          회전 고정
        </ReaderButton>
        <ReaderButton
          onPress={() => {
            const index = tones.indexOf(settings.backgroundTone);
            onSettingsChange({ backgroundTone: tones[(index + 1) % tones.length] });
          }}
        >
          배경
        </ReaderButton>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: chrome.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: chrome.surface
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  title: {
    flex: 1,
    color: chrome.text,
    fontSize: 16,
    fontWeight: "800"
  },
  page: {
    color: chrome.muted,
    fontSize: 12,
    fontWeight: "700"
  },
  actions: {
    gap: 8,
    paddingRight: 12
  }
});
