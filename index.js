const WebSocket = require('ws');
const server = new WebSocket.Server({ port: process.env.PORT || 8080 });

server.on('connection', (client, req) => {
  const protocols = req.headers['sec-websocket-protocol'];
  const target = new WebSocket(
    'ws://mannata.hostserv.xyz:25565',
    protocols ? protocols.split(',').map((p) => p.trim()) : []
  );

  client.binaryType = 'arraybuffer';
  target.binaryType = 'arraybuffer';

  target.on('open', () => {
    client.on('message', (msg, isBinary) => {
      if (target.readyState === WebSocket.OPEN) {
        target.send(msg, { binary: isBinary });
      }
    });
    target.on('message', (msg, isBinary) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg, { binary: isBinary });
      }
    });
  });

  client.on('close', () => target.close());
  target.on('close', () => client.close());
  client.on('error', () => target.close());
  target.on('error', () => client.close());
});
