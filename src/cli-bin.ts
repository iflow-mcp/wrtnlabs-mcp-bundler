#!/usr/bin/env node

/**
 * MCP Bundler CLI Entry Point
 * 
 * This is a demo/example MCP server using the bundler.
 * Users can create their own MCP servers using this bundler.
 */

import { bundler } from "./index.js";
import type { InMemoryMcpConnection } from "./mcp.js";
import { createDemoServer } from "./demo-server.js";

// Example/demo MCP server configuration
const demoServer = createDemoServer();

const server = bundler({
  name: "MCP Bundler Demo",
  version: "0.2.0",
  mcpServers: {
    demo: demoServer as InMemoryMcpConnection,
  },
});

server.run();