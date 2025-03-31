# Sample IMAS MCP Server

```bash
docker build -t tgrall/mcp-imas .
```


## Usage in your MCP Client

To use this MCP server in your own MCP client, you can reference it as a tool in your MCP configuration. Below is an example of how to configure the MCP server in your client:

```json
{
  "mcpServers": {
    "imas": {
      "command": "docker",
      "args": [
        "run",
        "-i",
        "--rm",
        "mcp/imas"
      ]
    }
  }
}
```

Add this configration in  .vscode/mcp.json file of your client project. 

## Example Usage

You can use the following prompt in GitHu Copilot Chat to use the MCP server:

> List all the services

> Can you give the the owner and git url of the service 5 ?

> Can you give me the list of all the databases used by octodemo services?

Using the tool `octodemo` directly in the chat: 

> #get_service_by_id  10

_Note: the service is using a JSON list of service located in `operations/service.ts` file. Thie services are not real and are only used for demonstration purposes._

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

