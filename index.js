const express= require("express")
const { connectMONGODb }= require("./connect")
const urlRoute= require("./routes/url")
const URL=require("./models/url")
const app=express();
const port=8001;


connectMONGODb("mongodb://127.0.0.1:27017/URLCREATER").then(()=>console.log("Mongodb connect.."))


app.use(express.json())
app.use('/url',urlRoute)

app.get("/:shortId",async(req,res)=>{
    const shortId= req.params.shortId
    const entry=await URL.findOneAndUpdate({
        shortId,
    },{
        $push :{
            visitHistory: {
                timestamp: Date.now(),
            },
        }
    })

    res.redirect(entry.redirectUrl)

})


app.listen(port,()=>console.log("server start...",port))