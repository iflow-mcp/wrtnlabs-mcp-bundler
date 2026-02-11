import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

export function createDemoServer() {
  const server = new Server({
    name: "mcp-bundler-demo",
    version: "1.0.0"
  }, {
    capabilities: { tools: {} }
  });

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [{
      name: "echo",
      description: "Echo back the input text - demo tool for MCP Bundler",
      inputSchema: {
        type: "object",
        properties: {
          text: { type: "string", description: "Text to echo back" }
        },
        required: ["text"]
      }
    }]
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    if (name === "echo") {
      return {
        content: [{ type: "text", text: `[MCP Bundler Demo] Echo: ${args.text}` }]
      };
    }
    throw new Error("Unknown tool: " + name);
  });

  return server;
}

export async function runDemoServer() {
  const server = createDemoServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}