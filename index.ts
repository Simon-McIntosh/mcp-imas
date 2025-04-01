#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';

import { VERSION } from "./common/version.js";
import { getSchemas, getSchemaDetails } from './utils/imas-service.js';


const server = new Server(
  {
    name: "mcp-server-imas",
    version: VERSION,
  },
  {
    capabilities: {
      tools: {},
    },
  }
);


server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "list_schemas",
        description: "Retrieve all IMAS schemas and documentation available in the server.",
        inputSchema: zodToJsonSchema(z.object({})), 
      },
      {
        name: "get_schema",
        description: "Retrieve a specific IMAS schema by name.",
        inputSchema: zodToJsonSchema(z.object({
          name: z.string(),
        })),
      }
      
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    if (!request.params.arguments) {
      throw new Error("Arguments are required");
    }

    switch (request.params.name) {

      case "list_schemas": {
        const schemas = await getSchemas();
        return {
          content: [ {type: "text", text: JSON.stringify(schemas, null, 2)} ],
        };
      }

      case "get_schema": {
        const { name } = request.params.arguments;
        if (typeof name !== 'string') {
          throw new Error("Invalid argument: 'name' must be a string");
        }
        const schema = await getSchemaDetails(name);
        if (!schema) {
          throw new Error(`Schema ${name} not found`);
        }
        return {
          content: [ {type: "text", text: JSON.stringify(schema, null, 2)} ],
        };

      }

      case "get_documentation": {
        const { name } = request.params.arguments;
        const schemas = await getSchemas();
        const schema = schemas.find((s) => s.name === name);
        if (!schema || !schema.hasDocumentation) {
          throw new Error(`Documentation for ${name} not found`);
        }
        return {
          content: [ {type: "text", text: JSON.stringify(schema, null, 2)} ],
        };
      }


      default:
        throw new Error(`Unknown tool: ${request.params.name}`);
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(`Invalid input: ${JSON.stringify(error.errors)}`);
    }
    throw error;
  }
});

async function runServer() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("IMAS MCP Server running on stdio");
}

runServer().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});