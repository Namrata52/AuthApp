const express =require('express');
const app = express();
const cookieParser = require('cookie-parser');

require('dotenv').config();
const PORT= process.env.PORT || 4000;

app.use(express.json());
require("./config/database").dbConnect();

app.use(cookieParser());
const user = require("./routes/user")
app.use('/api/v1',user);

app.listen(PORT,()=>{
    console.log(`app is litening at ${PORT}`)
})

//default
app.get("/",(req,res)=>{
res.send(`<h1>This is HomePage</h1>`);
})