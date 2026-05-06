const express = require('express');
const app = express();
const {Server} = require('socket.io');
const http= require('http');
const server = http.createServer(app);
const users={}
const  messageGet={}
const db = require('./db');
const schema = require('./schema');
const router = require('./rout');
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use('/',router)


const io = new Server(server,{
    cors:{
        origin:"*"
    }
});
io.on('connection',(socket)=>{
    console.log("new user connected");

    socket.on('disconnect',()=>{
        console.log("user disconnected");
    })
 socket.on('join',(data)=>{
   users[data]=socket.id;
     console.log( 'get name from  back ',data)
     console.log(users)

     io.emit('user-connected',Object.keys(users));
 })

// socket.on('private-chat',(data)=>{
//     console.log(data);
//     const room = [data.ap,data.bp].sort().join('-');
//     console.log(data.ap)
//     socket.join(room);
//     console.log(room);
//     const reciver=users[data.bp];
//     if(reciver){
//         io.to(reciver).emit('private-msg',data);
//     }
// })

socket.on('private-chat',(data)=>{
    console.log(data)
    const room = [data.ap,data.bp].sort().join('-');

    console.log(users)
    const reciver=users[data.bp]
    console.log(reciver)
    socket.join (room);
    console.log(room)
    console.log(data)
    const clients = io.sockets.adapter.rooms.get(room);
    console.log ('users' ,clients)
    io.to(room).emit('private-msg',data)





})

socket.on('send',(data)=>{
    // console.log(data);
console.log(data);
   const room = [data.username,data.name].sort().join('-');
   console.log( 'this data from backend ', data.message);

   messageGet[room]=[data.message];
   console.log(messageGet);
    io.to(room).emit('get',{message:data.message,username:data.username ,room:room});

})

    socket.on('join-room',(data)=>{
        socket.join(data);
        console.log(data);

    })
socket.on('typing',(data)=>{
    console.log(`${data.username} is typing`);
    socket.broadcast.emit('typing-msg',data.username);
})

    socket.on('stop-typing',(data)=>{
        console.log(`${data.username} stopped typing`);
        socket.broadcast.emit('stop-typing-msg' ,data.username);
    })
})

const start = async ()=>{
    await db();
    server.listen(3000,()=>{
        console.log("server is running on port 3000");
    });
}
start();

