import { RouterProvider } from "react-router"
import { Toaster } from "sonner"
import { appRouter } from "./app.router"

export const OrganizApp = () => {
  return (
    <div><Toaster />
    <RouterProvider router={appRouter} />
    </div>
  )
}
