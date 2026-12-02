export default function Home() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-2xl flex-1 flex-col justify-center gap-4 px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">TaskLog</h1>
      <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Email-to-HTML daily work log. Tasks arrive by email, get parsed into dated entries, and are
        published as a single HTML report.
      </p>
      <p className="text-sm text-zinc-500">Scaffold ready. The admin area comes in Phase 1.</p>
    </main>
  );
}
