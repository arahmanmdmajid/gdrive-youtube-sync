import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, Library, Users, UserCog, LogOut, GraduationCap, Sun, Moon, CalendarDays, Headphones } from "lucide-react";
import { getStoredUser, isLoggedIn } from "@/lib/auth";
import { logout } from "@/lib/student-api";
import { useTheme } from "@/lib/theme";

export function StudentLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const user = getStoredUser();
  const { theme, toggleTheme } = useTheme();

  // Signed-out visitors (the public hadith page) get no menu, only a way to sign in.
  const signedIn = isLoggedIn();
  const navigation = !signedIn
    ? []
    : user?.role === "admin"
      ? [
          { name: "Subjects", href: "/", icon: BookOpen },
          { name: "Library", href: "/library", icon: Library },
          { name: "Hifz Ahadith", href: "/hadith", icon: Headphones },
          { name: "Schedule", href: "/schedule", icon: CalendarDays },
          { name: "Class progress", href: "/class", icon: Users },
          { name: "Manage students", href: "/admin/students", icon: UserCog },
        ]
      : [
          { name: "Subjects", href: "/", icon: BookOpen },
          { name: "Library", href: "/library", icon: Library },
          { name: "Hifz Ahadith", href: "/hadith", icon: Headphones },
          { name: "Schedule", href: "/schedule", icon: CalendarDays },
        ];

  return (
    <div className="min-h-[100dvh] bg-background">
      <header className="border-b border-border sticky top-0 bg-background z-10">
        <div className="mx-auto max-w-3xl px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold text-sm">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="hidden sm:inline">Class Lectures</span>
          </div>
          <nav className="flex flex-wrap items-center gap-1">
            {navigation.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <Button variant={isActive ? "secondary" : "ghost"} size="sm" className="gap-1.5">
                    <item.icon className="h-4 w-4" />
                    <span className="sr-only sm:not-sr-only">{item.name}</span>
                  </Button>
                </Link>
              );
            })}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
            {signedIn ? (
              <Button variant="ghost" size="sm" className="gap-1.5" onClick={logout} title="Sign out">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">{user?.displayName ?? "Sign out"}</span>
              </Button>
            ) : (
              <Link href="/login">
                <Button size="sm">Sign in</Button>
              </Link>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-8 py-12">{children}</main>
    </div>
  );
}
