Shows an issue where the browser hangs on client side navigate directly after app mount.

To reproduce:

1. Checkout repo => `pnpm install` => `pnpm dev`
2. Open http://localhost:3000
3. Notice the browser tab hangs and displays the `/` route, while the URL has changed to the `/b` route
