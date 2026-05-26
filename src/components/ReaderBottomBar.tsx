import Slider from "@react-native-community/slider";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import type { Bookmark } from "../types/reader";
import { pageIndexToNumber, pageNumberToIndex, progressPercent } from "../utils/pageMath";
import { chrome } from "../utils/theme";

type Props = {
  pageIndex: number;
  pageCount: number;
  bookmarks: Bookmark[];
  onSeek: (pageIndex: number, scrollOffset?: number) => void;
};

export function ReaderBottomBar({ pageIndex, pageCount, bookmarks, onSeek }: Props) {
  const [input, setInput] = useState(String(pageIndexToNumber(pageIndex)));

  useEffect(() => {
    setInput(String(pageIndexToNumber(pageIndex)));
  }, [pageIndex]);

  function submitPage() {
    const nextPage = Number.parseInt(input, 10);
    if (Number.isFinite(nextPage)) {
      onSeek(pageNumberToIndex(nextPage, pageCount));
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.seekRow}>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={Math.max(pageCount - 1, 0)}
          step={1}
          value={pageIndex}
          minimumTrackTintColor={chrome.accent}
          maximumTrackTintColor="rgba(255, 255, 255, 0.25)"
          thumbTintColor={chrome.accent}
          onSlidingComplete={(value) => onSeek(value)}
        />
        <Text style={styles.percent}>{progressPercent(pageIndex, pageCount)}%</Text>
      </View>
      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          onSubmitEditing={submitPage}
          onBlur={submitPage}
          keyboardType="number-pad"
          selectTextOnFocus
          style={styles.input}
        />
        <Text style={styles.total}>/ {pageCount}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.bookmarks}>
          {bookmarks.length === 0 ? (
            <Text style={styles.empty}>책갈피 없음</Text>
          ) : (
            bookmarks.map((bookmark) => (
              <Pressable
                key={`${bookmark.pageIndex}-${bookmark.createdAt}`}
                style={styles.bookmark}
                onPress={() => onSeek(bookmark.pageIndex, bookmark.scrollOffset)}
              >
                <Text style={styles.bookmarkText}>{bookmark.pageIndex + 1}</Text>
              </Pressable>
            ))
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: chrome.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: chrome.surface
  },
  seekRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  slider: {
    flex: 1,
    height: 34
  },
  percent: {
    width: 42,
    color: chrome.muted,
    textAlign: "right",
    fontSize: 12,
    fontWeight: "700"
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  input: {
    width: 54,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: chrome.border,
    paddingHorizontal: 8,
    paddingVertical: 5,
    color: chrome.text,
    textAlign: "center",
    fontWeight: "800",
    backgroundColor: chrome.surfaceMuted
  },
  total: {
    color: chrome.muted,
    fontSize: 12,
    fontWeight: "700"
  },
  bookmarks: {
    alignItems: "center",
    gap: 6,
    paddingRight: 12
  },
  bookmark: {
    minWidth: 34,
    minHeight: 30,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "rgba(94, 194, 255, 0.18)",
    borderWidth: 1,
    borderColor: "rgba(94, 194, 255, 0.45)"
  },
  bookmarkText: {
    color: chrome.accent,
    fontSize: 12,
    fontWeight: "800"
  },
  empty: {
    color: chrome.muted,
    fontSize: 12
  }
});
