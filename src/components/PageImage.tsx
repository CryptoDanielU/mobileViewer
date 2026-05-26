import { Image } from "expo-image";
import { Dimensions, StyleSheet, View } from "react-native";

import type { ComicPage, FitMode } from "../types/reader";
import { scaledImageHeight } from "../utils/pageMath";

type Props = {
  page: ComicPage;
  fitMode: FitMode;
  backgroundColor: string;
  width?: number;
};

const screen = Dimensions.get("window");

export function PageImage({ page, fitMode, backgroundColor, width = screen.width }: Props) {
  const imageHeight = scaledImageHeight(page, width);

  return (
    <View style={[styles.frame, { backgroundColor }]}>
      <Image
        source={{ uri: page.uri }}
        style={[
          styles.image,
          fitMode === "width"
            ? { width, height: imageHeight }
            : { width, height: "100%", maxHeight: "100%" }
        ]}
        contentFit={fitMode === "width" ? "contain" : "contain"}
        transition={120}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden"
  },
  image: {
    alignSelf: "center"
  }
});
