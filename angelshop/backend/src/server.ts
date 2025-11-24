import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { env } from './config/env.js';
import { registerSocket } from './realtime/socket.js';

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: env.frontendOrigin }
});

registerSocket(io);

server.listen(env.port, () => {
  console.log(`Servidor iniciado en puerto ${env.port}`);
});
