const WebSocket = require('ws');
const server = new WebSocket.Server({ port: process.env.PORT || 8080 });

server.on('connection', (client) => {
  const target = new WebSocket('ws://mannata.hostserv.xyz:25565');
  target.on('open', () => {
    client.on('message', (msg) => target.send(msg));
    target.on('message', (msg) => client.send(msg));
  });
  client.on('close', () => target.close());
  target.on('close', () => client.close());
  client.on('error', () => target.close());
  target.on('error', () => client.close());
});
