import { WebSocketServer,WebSocket } from "ws";

const wss = new WebSocketServer({port:8080})


// connection
wss.on('connection',(socket,request)=>{
    const ip = request.socket.remoteAddress;

    socket.on('message',(rawData)=>{
        const message = rawData.toString()
        console.log({rawData})

        wss.clients.forEach((clients) => {
            if(clients.readyState === WebSocket.OPEN){
                clients.send(`Server Broadcast: ${message}`)
            }
        })
    })

    socket.on('error',(err)=>{
        console.log(`Error : ${err.message} from ${ip}`)
    })

    socket.on('close',()=>{
        console.log('Client disconnected!')
    })
})
// socket - individal to one client
// request - headers (cookies , ipaddress and more)

console.log('WebSocket server running on ws://localhost:8080');