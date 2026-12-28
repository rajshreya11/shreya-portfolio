export default function Missing() {
  return (
    <section className="reader">
      <h1>404</h1>
      <p>This route doesn’t exist.</p>
      <Link href="/">Return home ↗</Link>
    </section>
  );
}

import Link from "next/link";
