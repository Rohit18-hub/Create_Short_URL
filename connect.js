const mongoose= require('mongoose')

async function connectMONGODb(url) {
    return mongoose.connect(url)
}



module.exports={
    connectMONGODb,
}