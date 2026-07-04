import { Link } from "react-router"
import { ArrowRight, PenLine } from "lucide-react"
import { Button } from "@/components/ui/button"

export function App() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-8 p-6 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <PenLine className="size-5" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Blog CMS
          </h1>
          <p className="max-w-sm text-sm text-muted-foreground">
            A simple place to write, publish, and manage your posts.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Button render={<Link to="/posts" />}>
          View posts
          <ArrowRight data-icon="inline-end" />
        </Button>
        <Button variant="outline" render={<Link to="/login" />}>
          Sign in
        </Button>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        Press <kbd>d</kbd> to toggle dark mode
      </p>
    </div>
  )
}

export default App
