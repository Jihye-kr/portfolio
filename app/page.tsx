import Image from "next/image";
import Link from "next/link";
import { cases, host } from "@/content/cases";
import { about, site, strengths, tools } from "@/content/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="hero-who">
            {site.name}, {site.role}의 사이트 소개서
          </p>
          <h1>{site.intro}</h1>
          <ul className="strengths">
            {strengths.map((s) => (
              <li key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.proof}</p>
                <Link href={`/work/${s.slug}`}>{s.from} 보기</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className="wrap block">
        <h2 className="block-title">내가 만든 사이트</h2>
        <ul className="cards">
          {cases.map((c) => (
            <li key={c.slug}>
              <Link href={`/work/${c.slug}`} className="card">
                <span className="card-shot">
                  <Image
                    src={c.cover.src}
                    alt=""
                    width={c.cover.width}
                    height={c.cover.height}
                    sizes="(max-width: 720px) 60vw, 240px"
                    priority
                  />
                </span>
                <span className="card-order">{c.order}</span>
                <span className="card-name">{c.name}</span>
                <span className="card-summary">{c.summary}</span>
                <span className="card-more">만든 이야기 읽기</span>
              </Link>
              <a className="card-site" href={c.site}>
                {host(c.site)} 열기
              </a>
            </li>
          ))}
          <li>
            <div className="card card-empty">
              <span className="card-shot">준비 중</span>
              <span className="card-order">최종 프로젝트</span>
              <span className="card-name">다음 프로젝트</span>
              <span className="card-summary">2027년 1월에 이 자리에 추가합니다.</span>
            </div>
          </li>
        </ul>
      </section>

      <section id="about" className="wrap block split">
        <h2 className="block-title">소개</h2>
        <div>
          {about.map((p) => (
            <p key={p} className="lead">
              {p}
            </p>
          ))}
          <dl className="facts">
            {tools.map((t) => (
              <div key={t.label}>
                <dt>{t.label}</dt>
                <dd>{t.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="wrap block split">
        <h2 className="block-title">연락</h2>
        <div className="contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.github}>github.com/Jihye-kr</a>
          <p>
            이 사이트를 만든 방법은 <a href={site.repo}>GitHub 설명서</a>에 적어 두었습니다.
          </p>
        </div>
      </section>
    </>
  );
}
