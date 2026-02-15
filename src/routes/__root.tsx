import {
	HeadContent,
	Outlet,
	Scripts,
	createRootRouteWithContext,
} from "@tanstack/solid-router"

import { Suspense } from "solid-js"
import { HydrationScript } from "solid-js/web"

export const Route = createRootRouteWithContext()({
	shellComponent: RootComponent,
})

function RootComponent() {
	return (
		<html>
			<head>
				<HydrationScript />
			</head>
			<body>
				<HeadContent />
				<Suspense>
					<Outlet />
				</Suspense>
				<Scripts />
			</body>
		</html>
	)
}
