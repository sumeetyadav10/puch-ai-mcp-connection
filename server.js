require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

// mcp endpoint
app.post('/mcp', (req, res) => {
  const { id, method, params } = req.body;
  
  // init
  if (method === 'initialize') {
    res.json({
      jsonrpc: '2.0',
      id: id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: {
          name: 'test-mcp-server',
          version: '1.0.0'
        }
      }
    });
    return;
  }
  
  // list tools
  if (method === 'tools/list') {
    res.json({
      jsonrpc: '2.0',
      id: id,
      result: {
        tools: [
          {
            name: 'validate',
            description: 'Validates the bearer token',
            inputSchema: {
              type: 'object',
              properties: {
                token: { type: 'string' }
              },
              required: ['token']
            }
          },
          {
            name: 'hello',
            description: 'Says hello to user',
            inputSchema: {
              type: 'object',
              properties: {
                name: { type: 'string' }
              }
            }
          }
        ]
      }
    });
    return;
  }

  // handle tool calls
  if (method === 'tools/call') {
    const { name, arguments: args = {} } = params;
    
    if (name === 'validate') {
      // return my phone number
      res.json({
        jsonrpc: '2.0',
        id: id,
        result: {
          content: [
            {
              type: 'text',
              text: process.env.PHONE_NUMBER
            }
          ]
        }
      });
      return;
    }
    
    if (name === 'hello') {
      const greeting = `Hello ${args.name || 'World'}! This is my first MCP server :)`;
      const response = {
        jsonrpc: '2.0',
        id: id,
        result: {
          content: [
            {
              type: 'text',
              text: greeting
            }
          ],
          isError: false
        }
      };
      res.json(response);
      return;
    }
  }

  // unknown method
  res.json({
    jsonrpc: '2.0',
    id: id,
    error: {
      code: -32601,
      message: 'Method not found'
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});