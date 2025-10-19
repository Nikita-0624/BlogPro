var jwt = require("jsonwebtoken");
const jwt_secret  = "secret$code";

//defining the middleware------>
const userData = (req, res, next) =>{
    const token = req.header('auth_token'); //req.header is used to access a specific header from http request, this is why auth_token is used in the header to retrieve the token.
    if(!token){
        res.status(401).send({error:"please authenticate using a valid token"})
    }
    try{
        const data = jwt.verify(token,jwt_secret);
        req.user = data.user;
        next();
    }
    catch(err){
        res.status(401).send({ error:"please enter valid token"})
    }
}
module.exports = userData;