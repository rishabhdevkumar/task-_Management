const jwt = require("jsonwebtoken")

async function is_logged_in( req,res,next ){
    try{
        let token = req.headers.authorization
        if(!token){
            res.json({
                ok:false,
                msg:"no token provided"
            })
        }else{
            let user = jwt.verify(token,process.env.TOKEN_SECRET)
            req.user = user;
            next();
        }
    }catch(e){
        res.json({
            ok:false,
            msg:"Invalid Token"
        })
    }
}
module.exports ={
    is_logged_in
}

