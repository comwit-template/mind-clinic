/** 검색 결과와 공유 카드에 쓰는 기본값. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: "윈슬로 정신건강의학과",
  /** 로고 글자. 관리자와 없는 화면에서 쓴다. 사이트의 이름은 병원 정보를 따른다. */
  wordmark: "Winslow",
  title: "윈슬로 정신건강의학과 | 적고 싶은 만큼만 적고 예약하세요",
  description: "초진과 재진 시간, 진료 비용과 예약 가능한 날짜를 확인할 수 있습니다. 방문 전 메모는 선택 사항입니다.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
