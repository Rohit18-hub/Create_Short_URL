const shortid=require("shortid")
const URL=require("../models/url")

async function genaretNewShortUrl(req,res) {
    const body= req.body
    if(!body.url) return res.status(400).json({error :"give url..."})
    const shortId= shortid()


    await URL.create({
        shortId : shortId,
        redirectUrl : body.url,
        vistitHistort : []
    })

    return res.json ({id : shortId})
}

module.exports={
    genaretNewShortUrl,
}