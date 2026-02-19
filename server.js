const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static(__dirname));
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});
io.on('connection', (socket) => {
  console.log('هاتف اتصل: ' + socket.id);
  socket.on('offer', (data) => {
    socket.to(data.target).emit('offer', { offer: data.offer, sender: socket.id });
  });
  socket.on('answer', (data) => {
    socket.to(data.target).emit('answer', { answer: data.answer, sender: socket.id });
  });
  socket.on('ice-candidate', (data) => {
    socket.to(data.target).emit('ice-candidate', { candidate: data.candidate, sender: socket.id });
  });
  socket.on('disconnect', () => {
    io.emit('user-disconnected', socket.id);
  });
});
server.listen(3000, () => {
  console.log('✅ الخادم يعمل!');
});
