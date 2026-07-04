import { Link } from "react-router"
import { ArrowRight, PlusCircle } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { Button } from "../ui/button"

const posts = [
  { title: "Post 1", author: "Author 1", slug: "post-1" },
  { title: "Post 2", author: "Author 2", slug: "post-2" },
  { title: "Post 3", author: "Author 3", slug: "post-3" },
  { title: "Another take on Post 3", author: "Author 1", slug: "post-3" },
  { title: "Post 4", author: "Author 2", slug: "post-4" },
]

function Posts() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 p-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Posts
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {posts.length} published{" "}
            {posts.length === 1 ? "article" : "articles"}
          </p>
        </div>
        <Button render={<Link to="/create-post" />}>
          <PlusCircle data-icon="inline-start" />
          Create post
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {posts.map((post, index) => (
          <Link key={`${post.slug}-${index}`} to={`/posts/${post.slug}`}>
            <Card className="h-full transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle className="normal-case">{post.title}</CardTitle>
                <CardDescription>By {post.author}</CardDescription>
              </CardHeader>
              <CardContent>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  Read more
                  <ArrowRight className="size-3.5" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Posts
