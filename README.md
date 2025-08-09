# MCP Server for puch ai

simple mcp server to test puch ai connection test

## Setup

1. Clone this repo
2. Install stuff:
```bash
npm install
```

3. Create .env file refer .env.example
4. Run server:
```bash
npm start
```

## Connecting to Puch

### Local testing with ngrok:
1. Install ngrok and add auth token
2. Run ngrok http 3000
3. Use the https url in puch: /mcp connect https://your-ngrok-url.ngrok.app/mcp anytoken

## What it does

- Has a validate tool that returns your phone number
- Has a hello tool that greets users

thats it. basic stuff for testing mcp connection was just trying around connection next is making a project!

## Testing if it works

After connecting your server, send these messages to Puch AI:

1. Test hello tool:
```
use the hello tool to greet me
```

2. Test with name:
```
use the hello tool with name John
```

Note: Puch AI will show its own friendly message instead of the actual tool response. This is normal behavior. Your server is working if you see messages like "Executing user tool" or "tool_call".