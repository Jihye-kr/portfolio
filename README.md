# 김지혜 포트폴리오

프론트엔드 개발자 김지혜를 만든 사이트를 소개하는 사이트 소개서입니다.

**사이트:** https://jihye-portfolio-ecru.vercel.app

## 무엇이 있나

- 첫 화면: 한 줄 소개, 대표 역량 3개, 프로젝트 카드 3개, 소개, 연락처
- 케이스 2개: [이음](https://jihye-portfolio-ecru.vercel.app/work/ieum), [LeGo](https://jihye-portfolio-ecru.vercel.app/work/lego)
- 세 번째 칸은 최종 프로젝트 자리로 비워 두었습니다.

## 만든 방법

Next.js(웹 화면을 만드는 도구)로 만들고 Vercel에 배포했습니다(인터넷 주소로 누구나 열 수 있게 올렸습니다). 모든 페이지를 미리 만들어 두어서 서버 계산 없이 바로 열립니다.

케이스 글은 `content/cases.ts` 한 파일에 모여 있습니다. 새 프로젝트도 같은 여섯 단계로 추가합니다.

## AI 사용 지도

| 부분 | 만든 도구 | 쓴 프롬프트 | 사람이 결정한 것 |
| --- | --- | --- | --- |
| 첫 화면 | Claude Code | [`prompts/케이스.md`](prompts/케이스.md), [`brand.md`](brand.md) | 지원 직군, 사이트 소개서라는 방향, 한 줄 소개와 강점 3개 |
| 케이스 글 | Claude Code | [`prompts/케이스.md`](prompts/케이스.md) | 넣을 프로젝트, 이음의 지도 제안 이야기 |
| 디자인 규칙 | Claude Code | [`DESIGN.md`](DESIGN.md) | 최종 확인 |
| 휴대폰 화면 | Claude Code, Playwright(화면을 자동으로 찍는 도구) | [`prompts/화면점검.md`](prompts/화면점검.md) | 최종 확인 |

AI에게 맡긴 일과 확인한 방법은 [위임 로그](docs/위임로그/김지혜.md)에 있습니다.

## 함께 볼 문서

[brand.md](brand.md) · [DESIGN.md](DESIGN.md) · [역량 매트릭스](역량매트릭스.md) · [최종 프로젝트 기획](최종프로젝트_기획.md)

## 실행하기

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run shots    # 켜 둔 사이트를 1440px, 390px로 찍기
```
