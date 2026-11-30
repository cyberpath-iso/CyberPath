import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">CyberPath</h1>
      <p className="mt-2">
        Events, security challenges and career pathways from the ISO.
      </p>
      <ul className="mt-4 flex gap-4 underline">
        <li>
          <Link href="/quest">CyberQuest</Link>
        </li>
        <li>
          <Link href="/pathways">Career Pathways</Link>
        </li>
      </ul>
    </main>
  );
}
