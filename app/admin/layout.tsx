import { signOut } from "./actions";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-platinum">
      <div className="flex h-10 items-center justify-between border-b-2 border-black bg-white px-4 font-pixel text-[10px] text-black md:text-xs">
        <a href="/admin" className="flex items-center gap-2">
          <span>◆</span>
          <span>Control Panel</span>
        </a>
        <div className="flex items-center gap-4">
          <a
            href="/"
            className="underline decoration-dotted underline-offset-2"
          >
            View desktop
          </a>
          <form action={signOut}>
            <button className="border-2 border-black bg-white px-2 py-1 shadow-win active:translate-y-[1px] active:shadow-none">
              Log out
            </button>
          </form>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-8">{children}</div>
    </div>
  );
}
