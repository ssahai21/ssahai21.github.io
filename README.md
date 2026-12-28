# The Road Ahead

Shreya Sahai’s seven-stop portfolio. The first milestone is a complete trip from the Starting Line to the Workshop.

## Local development

Use Node 24 with npm. On this Mac, run `export PATH="$PWD/.tools/bin:$PATH"` from the repository root in each new terminal to use the local installation.

- Run `npm ci` on a fresh checkout.
- Run `npm run dev` and open the URL Vite prints.
- Run `npm run build` for strict TypeScript checks and a production build in dist/.
- Run `npm run preview` to serve that build locally.

## Sprint 0

Follow index.html → src/main.tsx → src/App.tsx → src/components/SceneIntro.tsx.
App supplies the content. SceneIntro defines how to display it. Try changing the tagline in App, then inspect the change with `git diff -- src/App.tsx`.

The mountains are temporary artwork. Sprint 1 covers static cockpit framing on desktop and mobile. Driving motion comes later.

## Publishing

Open a pull request against main to check the build. Before merging, select GitHub Actions as the Pages source and verify the custom domain in repository settings. Pushes to main publish dist/. Keep public/CNAME in sync with the root CNAME file.
