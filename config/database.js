const mongoose = require('mongoose');
require('dotenv').config();

exports.dbConnect = ()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("connection successfull")
    })
    .catch((err)=>{
        console.log("failed connection to db")
        console.error(err);
        process.exit(1);
    })
}