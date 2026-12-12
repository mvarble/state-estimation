# State Estimation

A textbook on state estimation: Gaussian inference, least squares and its numerics, filtering and smoothing, square-root methods, nonlinear estimation, consistency and observability, factor graphs and elimination, estimation on Lie groups, and gauge freedom.

It is written in the conventions of the [mesearch](https://github.com/mvarble/mesearch) packages and built as a static site:

```sh
npm install
npm run dev      # live site while writing
npm run build    # static site in build/
```

`AGENTS.md` holds the writing conventions, the notation, and how the hierarchical numbering works.

## Publishing

Every push to `main` runs `.github/workflows/build.yml`. The workflow runs the numbering test, the notation lint and the build, then publishes `build/` to GitHub Pages at <https://mvarble.github.io/state-estimation/>. Pull requests and other branches are checked and built but not published. For the workflow to publish, the repository's Pages source must be set to GitHub Actions: Settings → Pages → Build and deployment → Source.

The site is served under a path prefix, which `BASE` sets at build time, for example `BASE=/state-estimation npm run build`. The workflow takes the prefix from the Pages configuration, so a custom domain also works.
