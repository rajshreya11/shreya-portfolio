import { pageMeta } from "../../seo";
import { projects } from "../../data";
import { Demo, Flow } from "../../Demo";
import { notFound } from "next/navigation";
type Args = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function get({ params }: Args) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(a: Args) {
  const p = await get(a);
  return pageMeta("/projects/" + p.slug, p.title + " | Shreya Raj", p.intro);
}
export default async function Case(a: Args) {
  const p = await get(a),
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <section className="reader">
      <Link href="/#work">← Selected work</Link>
      <h1>{p.title}</h1>
      <small>{p.type}</small>
      <p>{p.intro}</p>
      {p.repo && <a href={p.repo}>GitHub ↗</a>}
      <Demo p={p} />
      <h2>The problem</h2>
      <p>{p.problem}</p>
      <h2>My contribution</h2>
      <p>{p.work}</p>
      <strong>{p.stack}</strong>
      <Flow project={p} />
      <h2>Testing and validation</h2>
      <p>{p.test}</p>
      <h2>Engineering considerations</h2>
      <p>{p.lesson}</p>
      <a className="btn" href={"/projects/" + next.slug}>
        Next · {next.title} →
      </a>
    </section>
  );
}

import Link from "next/link";
