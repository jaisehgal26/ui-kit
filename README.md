# UI Kit

- [`packages/ui-kit`](packages/ui-kit): the npm package, `@jaisehgal26/ui-kit`
- [`packages/mcp`](packages/mcp): the MCP server for AI coding tools
- [`site`](site): the website, for ui-kit.jaisehgal.com

```sh
npm install
npm run dev        # website with live reload
npm test           # package and MCP tests
npm run test:site  # builds the website into site/dist, then checks every link
```

Component docs and templates live in `packages/ui-kit/docs`. The website and the MCP server both read them, so each change is written once.
