// Node server which will handle socket connections
const io = require('socket.io')(3300, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });
  
  const users = {};
  
  io.on('connection', socket => {
    socket.on('new-user-joined', name => {
        //console.log("New user:", name);
        users[socket.id] = name;

        // Broadcast to everyone else
        socket.broadcast.emit('user-joined', name);
    });

    socket.on('send', message => {
        const user = users[socket.id]; // Get username for this socket
        socket.broadcast.emit('receive', {
            message: message,
            name: user  
        });
    });

    socket.on('disconnect', () => {
        const user = users[socket.id];
        socket.broadcast.emit('left', user);
        delete users[socket.id];
    });
});
  

