export const site = {
  name: "김지혜",
  role: "프론트엔드 개발자",
  intro: "필요한 순간에 필요한 답이 바로 보이는 화면을 만듭니다.",
  email: "jihyeg29@gmail.com",
  github: "https://github.com/Jihye-kr",
  repo: "https://github.com/Jihye-kr/portfolio",
};

export const strengths = [
  {
    title: "사용자의 문제에서 시작하기",
    proof: "외국인 29명의 설문과 인터뷰에서 나온 문제를 지도 화면으로 풀었습니다.",
    from: "이음",
    slug: "ieum",
  },
  {
    title: "원인을 찾아 요청 줄이기",
    proof: "글자마다 나가던 검색 요청을 묶어 9번에서 1번으로 줄였습니다.",
    from: "이음",
    slug: "ieum",
  },
  {
    title: "계산을 테스트로 확인하기",
    proof: "출발 시각 계산을 화면과 나누고, 자동 테스트 86개로 확인했습니다.",
    from: "LeGo",
    slug: "lego",
  },
];

export const about = [
  "전체 흐름을 먼저 빠르게 만들고, 결과를 확인하며 세부를 고쳐 나갑니다. 만든 것을 화면에서 바로 확인할 수 있는 프론트엔드가 이 방식과 잘 맞았습니다.",
  "이 방식이 사용자를 향하게 된 것은 급식실 설문 시스템 EZ System을 납품하면서였습니다. 처음에는 제출에 실패하면 화면을 되돌렸는데, 그때는 응답한 사람이 이미 자리를 떠난 뒤였습니다. 그래서 실패한 응답을 기기에 보관했다가 다시 보내도록 바꿨습니다.",
  "AI에게는 문서 초안, 코드, 테스트 작성을 맡깁니다. 무엇을 만들고 무엇을 뺄지, 어떤 안을 고를지는 제가 정합니다.",
];

export const tools = [
  { label: "화면", items: "Next.js, React, TypeScript, Tailwind CSS" },
  { label: "데이터", items: "TanStack Query, Zustand, Supabase" },
  { label: "확인", items: "Vitest(자동 테스트), Playwright(화면 캡처)" },
  { label: "AI", items: "Claude Code로 설계 문서, 코드, 테스트 작성" },
];
