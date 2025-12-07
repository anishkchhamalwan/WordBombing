import express from 'express';
import cors from 'cors';
//import dotenv from 'dotenv';
import {Server} from 'socket.io';
import http from 'http';
import { registerSocketHandlers } from '../socket/io.js';
import roomRoutes from '../routes/roomRoutes.js';

//import { db } from '../config/db.js';

//dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        origin: '*',
        methods: ['GET','POST']
    }
});

app.use("/room", roomRoutes);

registerSocketHandlers(io);


server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});