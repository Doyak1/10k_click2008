// 매월 이 파일만 고치면 홈페이지 내용이 바뀝니다. 확인된 자료만 입력하세요.
const DATA = {
  members: 150,
  latestEpisode: 226,
  joinUrl: "",      // 회원 가입 신청서 링크
  liveUrl: "https://www.youtube.com/@TV-oz3hg/streams",      // 유튜브 생방송 링크
  mascot: "mascot.png",   // 로고 이미지 파일명
  next: { date: "", guest: "" },   // date를 비우면 다음 달 첫째 수요일을 자동 표시
  notices: [],      // ["공지 내용"]
  drawResults: [],  // ["226회 당첨: 이름"]
  // category: 교육, 환경 및 생태, 공동체, 돌봄 및 복지, 봉사활동, 인권 및 다양성, 문화 및 예술, 기타 사회적 실천
  interviews: [
    { ep:226, name:"이순정", category:"환경 및 생태", title:"생태환경 활동가 이순정님의 이야기" },
    { ep:225, name:"경천공간", category:"돌봄 및 복지", title:"아동 그룹홈 경천공간 특집" },
    { ep:224, name:"미륵사 포교사", category:"기타 사회적 실천", title:"미륵사 포교사 특집" },
    { ep:223, name:"해피캠프", category:"기타 사회적 실천", title:"해피캠프 특집" }
    // 추가 항목: photo, intro, summary, change, youtube, cardnews
  ],
  donations: [
    { ep:225, winner:"홍현정", place:"인도 기원정사 천축선원 보광학교", amount:1550000,
      reason:"아이들이 진리를 배우고 주인 된 마음으로 성장할 수 있도록 교육을 응원합니다." }
    // 추가 항목: date, use, after, photo, video
  ]
};
