import { authAtom } from "@/atoms/auth-atom"
import { useSetAtom } from "jotai"
import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router"

export function SingUp() {
  const setAuth = useSetAtom(authAtom)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    setAuth(true)
    // Send the user back to whatever authenticated route they were
    // trying to reach (AuthLayout stashes it in location.state.from),
    // falling back to /posts for a fresh sign-in.
    const from = (location.state as { from?: Location })?.from
    navigate(from ? `${from.pathname}${from.search ?? ""}` : "/posts", {
      replace: true,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 p-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="size-8 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-foreground" />
        <p className="text-sm text-muted-foreground">Signing you in…</p>
      </div>
    </div>
  )
}
