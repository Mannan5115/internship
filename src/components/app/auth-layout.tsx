import { authAtom } from "../../atoms/auth-atom"
import { useSetAtom, useAtom } from "jotai"
import { Navigate, Outlet, useLocation, useNavigate, Link } from "react-router"
import { FileText, LogOut, PlusCircle, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/posts", label: "Posts", icon: FileText },
  { to: "/create-post", label: "New post", icon: PlusCircle },
  { to: "/user", label: "Account", icon: User },
]

export function AuthLayout() {
  const [auth] = useAtom(authAtom)
  const setAuth = useSetAtom(authAtom)
  const navigate = useNavigate()
  const location = useLocation()

  if (!auth) {
    // Declaratively redirect instead of calling `navigate()` during render.
    // Calling navigate() while rendering triggers a state update on another
    // component mid-render, which React (and React Router) doesn't support -
    // it's what caused routes to redirect incorrectly / get stuck when
    // moving between authenticated pages. `replace` also keeps the login
    // bounce out of browser history, and we remember where the user was
    // headed so sign-in can send them back.
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
          <Link
            to="/posts"
            className="font-heading text-sm font-semibold tracking-widest uppercase"
          >
            Blog CMS
          </Link>
          <nav className="flex items-center gap-1">
            {navItems.map(({ to, label, icon: Icon }) => {
              const active =
                location.pathname === to ||
                (to !== "/posts" && location.pathname.startsWith(to))
              return (
                <Link
                  key={to}
                  to={to}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                    active && "bg-muted text-foreground"
                  )}
                >
                  <Icon className="size-3.5" />
                  {label}
                </Link>
              )
            })}
            <Button
              variant="ghost"
              size="icon-sm"
              className="ml-1"
              aria-label="Log out"
              onClick={() => {
                setAuth(false)
                navigate("/login", { replace: true })
              }}
            >
              <LogOut className="size-3.5" />
            </Button>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
