// server.js
const express = require('express');
const cors = require('cors');
const app = express();

// Enable CORS for React app
app.use(cors());
app.use(express.json());

// Store connected clients
let clients = [];

// SSE endpoint - React will connect here
app.get('/result', (req, res) => {
  // Set headers for SSE
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  
  // Add this client to the list
  const clientId = Date.now();
  const newClient = {
    id: clientId,
    res
  };
  clients.push(newClient);
  
  console.log(`Client ${clientId} connected. Total clients: ${clients.length}`);
  
  // Send initial connection message
  res.write(`data: ${JSON.stringify({ 
    type: 'CONNECTED', 
    message: 'Connected to SSE server' 
  })}\n\n`);
  
  // Remove client when connection closes
  req.on('close', () => {
    clients = clients.filter(client => client.id !== clientId);
    console.log(`Client ${clientId} disconnected. Total clients: ${clients.length}`);
  });
});

// Function to broadcast to all connected clients
function broadcast(data) {
  clients.forEach(client => {
    client.res.write(`data: ${JSON.stringify(data)}\n\n`);
  });
}

// Example: Simulate random notifications every 10 seconds
setInterval(() => {
  if (clients.length > 0) {
    const notifications = [
      { id: "c320"},
      { id: "dba0"},
      { id: "bee3"},
      { id: "3d8b"},
      { id: "fcf9"},
      { id: "27c4"},
      { id: "50b5"},
    ];
    
    const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
    broadcast(randomNotification);
    console.log('Sent notification:', randomNotification.id);
  }
}, 1000);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`SSE Server running on http://localhost:${PORT}`);
  console.log(`SSE endpoint: http://localhost:${PORT}/result`);
});