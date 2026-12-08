const {WebSocketServer} = require('ws');

function peerProxy(httpServer) {
    const socketServer = new WebSocketServer({server: httpServer});
    socketServer.on('connection', (socket) => {
        console.log('Websocket connected');
    });
}


module.exports = { peerProxy};
