const db = require('mongoose')
const connect = async ()=>{
    try {
        await db.connect('mongodb://localhost:27017/chat')
            .then(()=>console.log('connected to db'))
    }
catch (err) {
        console.log(err);
}
    // .catch((err)=>console.log(err))
}
module.exports = connect;