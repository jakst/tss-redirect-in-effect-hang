import { createRouter as createTanStackRouter } from "@tanstack/solid-router"
import { routeTree } from "./routeTree.gen"

export function getRouter() {
	const router = createTanStackRouter({
		routeTree,
		basepath: "/app",
	})

	return router
}

declare module "@tanstack/solid-router" {
	interface Register {
		router: ReturnType<typeof getRouter>
	}
}
