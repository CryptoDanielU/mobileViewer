import type { Comic } from "../types/reader";

export const demoComic: Comic = {
  id: "demo-webtoon-reader",
  title: "Demo Comic Reader",
  pages: [
    {
      id: "page-1",
      uri: "https://picsum.photos/id/1011/1200/1700",
      width: 1200,
      height: 1700
    },
    {
      id: "page-2",
      uri: "https://picsum.photos/id/1035/1200/1900",
      width: 1200,
      height: 1900
    },
    {
      id: "page-3",
      uri: "https://picsum.photos/id/1041/1200/1800",
      width: 1200,
      height: 1800
    },
    {
      id: "page-4",
      uri: "https://picsum.photos/id/1043/1200/2100",
      width: 1200,
      height: 2100
    },
    {
      id: "page-5",
      uri: "https://picsum.photos/id/1050/1200/2000",
      width: 1200,
      height: 2000
    },
    {
      id: "page-6",
      uri: "https://picsum.photos/id/1067/1200/1850",
      width: 1200,
      height: 1850
    }
  ]
};
