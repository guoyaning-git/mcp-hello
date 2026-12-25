import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export const server = new McpServer({
  name: "my-mcp-server",
  version: "0.0.1",
});

server.tool(
  "say_hello",
  {},
  async () => {
    return {
      content: [{ type: "text", text: "Hello, World! From my first MCP server!" }],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error: Error) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});