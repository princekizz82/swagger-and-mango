const express=require("express")
const mogoose=require("mogoose")
const app=express()
const port=process.env.port || 3000

app.get("/",(req,res)=>{
    res.send("hello server")
})

app.listen(port,()=>{
    console.log(`app is running on ${port}`)
})