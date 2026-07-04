import { Link, useParams } from "react-router"
import { ArrowLeft } from "lucide-react"
import { Button } from "../ui/button"

function RenderPost() {
  const { slug } = useParams()
  const title = slug
    ?.split("-")
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ")

  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-6 p-6 py-10">
      <Button
        variant="ghost"
        size="sm"
        render={<Link to="/posts" />}
        className="-ml-3 w-fit"
      >
        <ArrowLeft data-icon="inline-start" />
        Back to posts
      </Button>
      <header className="flex flex-col gap-2 border-b pb-6">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          {title}
        </h1>
        <p className="text-sm text-muted-foreground">
          Slug: <code className="font-mono">{slug}</code>
        </p>
      </header>
      <p className="leading-relaxed text-muted-foreground">
        This post doesn't have any content wired up yet — hook this page up
        to your data source to render the full article body.
      </p>
    </article>
  )
}

export default RenderPost
