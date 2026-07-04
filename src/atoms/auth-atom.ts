import { atomWithStorage } from "jotai/utils"

// Persisted so an authenticated session survives page refreshes/tab
// re-opens instead of bouncing the user back to /login every time.
export const authAtom = atomWithStorage("blog-cms:auth", false)