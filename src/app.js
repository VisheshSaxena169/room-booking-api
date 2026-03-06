const express= require('express')
const cookieParser=require('cookie-parser')



const authRouter=require('./routes/auth.routes')
const roomRoutes=require('./routes/room.routes')
const bookingRoutes=require('./routes/booking.routes')

const app=express();

app.use(cookieParser());
app.use(express.json());


app.use("/api/auth",authRouter);

app.use("/api/rooms", roomRoutes);

app.use("/api/bookings", bookingRoutes);




module.exports=app;