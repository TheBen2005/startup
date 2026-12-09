const { WebSocketServer, WebSocket } = require('ws'); 
let socketServer;                                       

function peerProxy(httpServer) {
  socketServer = new WebSocketServer({ server: httpServer });   

  socketServer.on('connection', (socket) => {
    console.log('Websocket connected');
  });
}

function broadcast(message) {                           
  socketServer.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

module.exports = { peerProxy, broadcast };               
