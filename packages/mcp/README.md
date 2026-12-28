# UI Kit MCP server

Teaches AI coding tools [UI Kit](https://www.npmjs.com/package/@jaisehgal26/ui-kit), a Tailwind CSS 4 component library, so they write its real class names instead of guessing.

![A chat asks for a team member row with a role badge and an invite button, and the finished row below it](https://ui-kit.jaisehgal.com/readme/mcp.webp)

It knows all 90 components, 43 charts, six themes and the page templates, with examples in HTML and JSX.

[Website](https://ui-kit.jaisehgal.com/mcp/) | [Components](https://ui-kit.jaisehgal.com/components/) | [Charts](https://ui-kit.jaisehgal.com/charts/)

## Add it to your tool

You need Node.js 20 or newer. There is nothing to install first: `npx` fetches it.

**Claude Code**

```sh
claude mcp add ui-kit -- npx -y @jaisehgal26/ui-kit-mcp
```

**Cursor**, in `.cursor/mcp.json`

```json
{
  "mcpServers": {
    "ui-kit": {
      "command": "npx",
      "args": [
        "-y",
        "@jaisehgal26/ui-kit-mcp"
      ]
    }
  }
}
```

**VS Code**, in `.vscode/mcp.json`

```json
{
  "servers": {
    "ui-kit": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "-y",
        "@jaisehgal26/ui-kit-mcp"
      ]
    }
  }
}
```

For any other tool, run `npx -y @jaisehgal26/ui-kit-mcp` as a stdio server.

Your project also needs the kit itself:

```sh
npm install @jaisehgal26/ui-kit
```

## Ask for something

> Use the ui-kit tools to build a team members page with a table, role badges and an invite modal.

> Add a line chart of orders by day, in the royal theme, as JSX.

These are the kinds of parts it can put together:

![A kanban board, calendar, product card, chat, countdown, rating, switch and progress ring](https://ui-kit.jaisehgal.com/readme/components.webp)

![A globe with routes, a river chart, a rose chart and a sunburst](https://ui-kit.jaisehgal.com/readme/charts.webp)

## Tools

| Tool | What it returns |
| --- | --- |
| `get_guide` | Install steps, class words and themes |
| `list_components` | Every component and its main class |
| `get_component` | Classes, attributes, accessibility notes and examples for one component |
| `list_charts` | Every chart and when to use it |
| `get_chart` | Options, accessibility notes and examples for one chart |
| `list_templates` | Every page template |
| `get_template` | The full code of one template |

`get_component`, `get_chart` and `get_template` take `format`: `html` (default) or `jsx`.

## What it can see

Only the kit's own documentation, which comes with the package. It cannot read or change your files.

## License

MIT
