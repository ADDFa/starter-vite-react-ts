import type { RouteObject } from "react-router"
import Home from "app/pages/Home"

const indexRoutes: RouteObject[] = [
    {
        path: "/",
        element: <Home />
    }
]

export default indexRoutes
