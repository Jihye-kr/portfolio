import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCase, host, type Shot } from "@/content/cases";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCase((await params).slug);
  return c ? { title: c.name, description: c.summary } : {};
}

function Figure({ shot }: { shot: Shot }) {
  return (
    <div className="figure" tabIndex={0} role="group" aria-label="그림, 옆으로 밀어서 볼 수 있습니다">
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} />
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="step">
      <h2>
        <span aria-hidden="true">{n}</span>
        {title}
      </h2>
      <div className="step-body">{children}</div>
    </section>
  );
}

export default async function CasePage({ params }: Props) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  const next = cases[(cases.indexOf(c) + 1) % cases.length];

  return (
    <article className="wrap case">
      <header className="case-head">
        <p className="card-order">{c.order}</p>
        <h1>{c.name}</h1>
        <p className="lead">{c.summary}</p>
        <a className="visit" href={c.site}>
          {host(c.site)} 열기
        </a>
        <dl className="facts">
          {c.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <ul className="shots" tabIndex={0} aria-label="화면 모음">
        {c.shots.map((s) => (
          <li key={s.src}>
            <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="240px" priority />
          </li>
        ))}
      </ul>

      <Step n={1} title="문제">
        {c.problem.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {c.problemFigure && <Figure shot={c.problemFigure} />}
      </Step>

      <Step n={2} title="내 역할과 판단">
        <p>{c.role}</p>
        <ul className="decisions">
          {c.decisions.map((d) => (
            <li key={d.what}>
              <strong>{d.what}</strong>
              <p>{d.why}</p>
            </li>
          ))}
        </ul>
      </Step>

      <Step n={3} title="과정">
        <div className="who">
          <div>
            <h3>AI가 한 것</h3>
            <ul>
              {c.process.ai.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>내가 결정한 것</h3>
            <ul>
              {c.process.me.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        {c.processFigure && <Figure shot={c.processFigure} />}
      </Step>

      <Step n={4} title="결과">
        <dl className="results">
          {c.results.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>
                {r.before && (
                  <>
                    <span className="sr">전: </span>
                    <s>{r.before}</s>
                    <span className="sr">후: </span>
                  </>
                )}
                <b>{r.after}</b>
              </dd>
            </div>
          ))}
        </dl>
        <p className="note">{c.resultNote}</p>
      </Step>

      <Step n={5} title="배운 점">
        {c.lessons.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </Step>

      <Step n={6} title="링크">
        <ul className="links">
          {c.links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </Step>

      <nav className="case-nav" aria-label="다른 페이지">
        <Link href="/#work">프로젝트 모두 보기</Link>
        <Link href={`/work/${next.slug}`}>다음: {next.name}</Link>
      </nav>
    </article>
  );
}
