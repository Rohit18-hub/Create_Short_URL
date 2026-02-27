const express= require("express")
const {genaretNewShortUrl}=require("../controllers/url")
const router= express.Router()


router.post("/" ,genaretNewShortUrl)

// router.get("/")


module.exports=router