// 케이스를 바꾸려면 이 파일만 고치면 됩니다. 모든 프로젝트가 같은 여섯 단계를 씁니다.

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Case {
  slug: string;
  order: string;
  name: string;
  summary: string;
  site: string;
  meta: { label: string; value: string }[];
  cover: Shot;
  shots: Shot[];
  problem: string[];
  problemFigure?: Shot;
  role: string;
  decisions: { what: string; why: string }[];
  process: { ai: string[]; me: string[] };
  processFigure?: Shot;
  results: { label: string; before?: string; after: string }[];
  resultNote: string;
  lessons: string[];
  links: { label: string; href: string }[];
}

const phone = (name: string, alt: string, width = 375, height = 812): Shot => ({
  src: `/work/${name}`,
  alt,
  width,
  height,
});

export const cases: Case[] = [
  {
    slug: "ieum",
    order: "프로젝트 1",
    name: "이음",
    summary: "한국에 사는 외국인이 동네에서 물어볼 사람과 모임을 찾는 지도 서비스",
    site: "https://ieum.rktclgh.site",
    meta: [
      { label: "맡은 일", value: "프론트엔드" },
      { label: "팀", value: "4명 (프론트엔드 1, 백엔드 2, 디자이너 1)" },
      { label: "기간", value: "2026.06.22 – 07.21" },
      { label: "수상", value: "신한 스퀘어브릿지 청년 해커톤 3기 혁신상 (9팀 중 3위)" },
    ],
    cover: phone("ieum-map-overview.png", "이음 지도 화면. 주변 모임과 질문이 핀으로 표시된다"),
    shots: [
      phone("ieum-map-overview.png", "지도 위에 모임과 질문이 핀으로 표시된 첫 화면"),
      phone("ieum-list-overview.png", "모임과 질문을 목록으로 보는 화면"),
      phone("ieum-question-detail.png", "질문에 AI가 먼저 답하고 사람이 이어서 답하는 화면"),
      phone("ieum-language-select.png", "일곱 개 언어 가운데 하나를 고르는 화면"),
    ],
    problem: [
      "팀에서 외국인 29명을 설문했습니다. 한국인과의 소통, 비자 서류 준비, 정착에 필요한 정보 찾기, 언어와 문화 적응이 어렵다는 답이 나왔습니다. 비자 준비는 이미 돕는 서비스가 있어, 정보 찾기와 문화 적응에 집중하기로 했습니다.",
      "이어서 일본과 러시아에서 온 유학생 3명을 깊이 인터뷰했습니다. 정보가 모자란 것보다 너무 많은 것이 더 큰 문제였습니다. 한국에 아는 사람이 없으면 도움을 부탁하기도 어려워했습니다.",
      "팀은 문제를 “도움이 필요한 순간에 딱 맞게 물어볼 곳이 없다”로 좁혔습니다. 완성한 이음에서는 지도 위에서 가까운 사람에게 질문하고, 근처 모임에 참여할 수 있습니다.",
    ],
    role: "팀의 프론트엔드를 맡아 화면 설계, 구현, 서버 연결을 했습니다. 서비스를 지도 중심으로 만들자는 제안도 했습니다.",
    decisions: [
      {
        what: "질문과 모임을 지도 위에 올리자고 제안했습니다.",
        why: "처음에 팀은 비자와 국적에 맞춘 온보딩 안내를 주요 기능으로 생각했습니다. 사용자 조사를 해 보니 서류 문제는 대부분 입국 전에, 또는 단체의 도움으로 해결하고 있었습니다. 그래서 입국 뒤의 실생활과 외로움에 집중하자고 보았습니다. 지도에서는 처음 온 사람과 그 동네에 사는 사람이 위치를 기준으로 바로 만날 수 있습니다.",
      },
      {
        what: "로그인 갱신 요청을 하나만 보내고, 나머지는 그 결과를 함께 기다리게 했습니다.",
        why: "로그인 시간이 끝나면 여러 요청이 동시에 갱신을 시도했고, 서버가 이를 도난으로 보고 모두 로그아웃시켰습니다. 줄 세우기 방식보다 코드가 적고 원인을 바로 없애는 방법이었습니다.",
      },
      {
        what: "검색 결과 거르기는 바로 하고, 서버 요청만 0.3초 기다렸다 보냈습니다.",
        why: "한글은 한 글자를 만드는 동안에도 입력이 여러 번 바뀌어 요청이 크게 늘었습니다. 검색 버튼을 따로 두면 바로 반응하는 느낌이 사라집니다.",
      },
      {
        what: "채팅 목록을 바로 새로 고칠 방법을 문서로 적어 백엔드에 요청했습니다.",
        why: "처음에는 화면이 5초마다 새 메시지가 있는지 서버에 물었습니다. 새 소식이 생길 때 서버가 알려 주면 되기 때문에, 알려 줄 시점과 데이터 형식을 정리해 전달하고 화면에 연결했습니다.",
      },
      {
        what: "일곱 개 언어를 처음부터 지원하고, 화면 코드에 한글을 직접 쓰지 않는 규칙을 세웠습니다.",
        why: "외국인이 쓰는 서비스라서 번역이 나중에 붙이는 기능이 아니라 기본이어야 했습니다.",
      },
    ],
    process: {
      ai: ["기능별 설계 문서와 작업 계획 초안", "코드 초안 일부", "코드 검토 의견"],
      me: [
        "서비스를 지도 중심으로 만들자고 제안하기",
        "로그인 갱신 방법 세 가지를 비교하고 하나를 고르기",
        "서버 요청을 기다리는 시간(0.3초)",
        "지원할 언어와 번역 규칙",
      ],
    },
    results: [
      { label: "“강남역”을 입력할 때 검색 요청", before: "9번", after: "1번" },
      { label: "여섯 요청이 동시에 만료될 때 갱신 요청", before: "6번", after: "1번" },
      { label: "같은 상황에서 강제로 로그아웃된 요청", before: "6건", after: "0건" },
    ],
    resultNote:
      "실제 코드와 같은 동작을 스크립트로 재현해 센 값입니다. 실제 사용자 기록에서 잰 값은 아닙니다.",
    lessons: [
      "혼자 맡은 범위가 넓을수록 로그인과 서버 요청 부분을 먼저 정리해야 화면을 빨리 만들 수 있다는 것을 배웠습니다.",
      "다음에는 재현 실험에서 멈추지 않고, 출시한 뒤 실제 사용 기록으로도 확인하려고 합니다.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/rktclgh/ieum_FE" },
      { label: "사이트", href: "https://ieum.rktclgh.site" },
    ],
  },
  {
    slug: "lego",
    order: "프로젝트 2",
    name: "LeGo",
    summary: "지하철을 타려면 언제 나서야 하는지 초 단위로 알려 주는 웹앱",
    site: "https://lego-jihye.vercel.app",
    meta: [
      { label: "맡은 일", value: "기획, 디자인, 개발" },
      { label: "팀", value: "혼자" },
      { label: "공개", value: "2026.11" },
      { label: "도구", value: "Next.js, three.js, Claude Code" },
    ],
    cover: phone("lego-main.jpg", "LeGo 화면. 1분 10초 뒤 출발하라는 안내와 3D 열차", 750, 1623),
    shots: [
      phone("lego-setup.jpg", "승강장까지 걸리는 시간을 고르는 화면", 750, 1623),
      phone("lego-main.jpg", "출발까지 남은 시간과 3D 승강장이 보이는 화면", 750, 1623),
      phone("lego-now.jpg", "지금 출발하라고 알려 주는 화면", 750, 1623),
    ],
    problem: [
      "지하철 앱은 “3분 후 도착”이라고 알려 줍니다. 하지만 승강장까지 6분이 걸린다면 그 열차는 이미 놓친 것입니다.",
      "지하철을 타는 사람은 지금 나가면 탈 수 있는지를 매번 직접 계산해야 했습니다.",
    ],
    problemFigure: {
      src: "/work/problem-timeline.png",
      alt: "열차는 3분 뒤에 오는데 승강장까지 6분이 걸려 열차를 놓치는 상황을 그린 시간 선",
      width: 1480,
      height: 302,
    },
    role: "혼자 기획하고 디자인하고 만들었습니다.",
    decisions: [
      {
        what: "입력받는 시간을 “승강장까지 걸리는 시간” 하나로 줄였습니다.",
        why: "여유 시간까지 포함한 값 하나면 출발 시각을 계산할 수 있습니다.",
      },
      {
        what: "탈 열차는 시간표에서 고르고, 실시간 정보는 늦어진 시간을 고치는 데만 썼습니다.",
        why: "서울시 실시간 정보는 방향마다 다음 두 대까지만 옵니다. 역까지 오래 걸리는 사람은 그 정보만으로 탈 열차를 고를 수 없습니다.",
      },
      {
        what: "노선을 색으로만 나누지 않고 번호를 항상 함께 보여 줬습니다.",
        why: "색을 구별하기 어려운 사람도 노선을 알아볼 수 있어야 합니다.",
      },
    ],
    process: {
      ai: ["화면 시안 여러 개", "화면과 계산 코드", "계산을 확인하는 테스트 코드"],
      me: [
        "만들기 전에 적어 둔 규칙과 기능 명세",
        "시안 가운데 구현할 것 고르기",
        "출발 안내 다섯 단계와 각 단계가 바뀌는 시각",
      ],
    },
    processFigure: {
      src: "/work/delay-correction.png",
      alt: "보이는 열차 두 대가 늦어진 시간의 가운데 값으로 다음 열차의 도착 시각을 예상하는 그림",
      width: 1480,
      height: 331,
    },
    results: [
      { label: "사용자가 보는 안내", before: "3분 후 도착", after: "1분 10초 후 출발하세요" },
      { label: "1~9호선에서 고를 수 있는 열차", before: "다음 두 대", after: "그날 시간표 전체" },
      { label: "계산을 확인하는 자동 테스트", after: "86개 모두 통과" },
    ],
    resultNote:
      "테스트는 2026년 12월 23일에 다시 돌려 확인했습니다. 다른 사람이 써 본 결과는 아직 재지 못했습니다.",
    lessons: [
      "규칙을 먼저 문서로 적어 두면 AI와 나누는 대화가 바뀌어도 같은 기준에서 다시 시작할 수 있었습니다.",
      "코드를 쓰기 전에 시안을 보고 고르면 필요한 것만 만들 수 있었습니다.",
      "신분당선처럼 시간표가 없는 노선은 아직 다음 두 대까지만 안내합니다.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Jihye-kr/lego" },
      { label: "사이트", href: "https://lego-jihye.vercel.app" },
      { label: "소개 영상 (31초)", href: "https://github.com/Jihye-kr/lego/blob/main/docs/lego-promo.mp4" },
    ],
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);

/** 주소에서 https://를 뺀 이름 */
export const host = (url: string) => new URL(url).host;
