import { User } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card"

function Account() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 p-6 py-10">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Account
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your profile and preferences.
        </p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-muted">
              <User className="size-4 text-muted-foreground" />
            </div>
            <div>
              <CardTitle className="normal-case">Signed-in user</CardTitle>
              <CardDescription>
                Profile details aren't wired up yet.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>
    </div>
  )
}

export default Account
