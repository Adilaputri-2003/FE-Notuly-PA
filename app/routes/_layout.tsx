import { Outlet } from "react-router";
import { ThemeToggle } from "~/components/theme-toggle";

export default function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold">Notuly</h1>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
              v0.1.0
            </span>
          </div>
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}