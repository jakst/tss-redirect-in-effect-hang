import { createFileRoute, Link } from "@tanstack/solid-router"
import { createEffect } from "solid-js"

export const Route = createFileRoute("/")({
	component: RouteComponent,
})

function RouteComponent() {
	const navigate = Route.useNavigate()

	createEffect(() => {
		navigate({ to: "/b" })
	})

	return (
		<>
			<div>Hello "/"!</div>
			<Link to="/b">To /b</Link>
		</>
	)
}
