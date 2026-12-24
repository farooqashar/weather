# Weather

This React app looks up current weather by city via GraphQL and is hosted on Vercel at https://weather-wine.vercel.app/.

## Local development

Use Node.js 24 and Yarn Classic.

```sh
corepack yarn@1.22.22 install --frozen-lockfile
corepack yarn@1.22.22 start
```

Open http://localhost:3000. To run the test suite, use `corepack yarn@1.22.22 test`.

Run `corepack yarn@1.22.22 build` to create the production bundle in `build/`, then `corepack yarn@1.22.22 preview` to serve it locally.
