import { Server } from 'socket.io';

let io: Server | null = null;

export const registerSocket = (server: Server) => {
  io = server;
  io.on('connection', (socket) => {
    socket.emit('connected', { message: 'Socket conectado' });
  });
};

export const emitEvento = (evento: string, payload: unknown) => {
  if (io) {
    io.emit(evento, payload);
  }
};
