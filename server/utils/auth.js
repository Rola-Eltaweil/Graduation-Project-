import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  try {
    let token =
      req?.cookies?.accesstoken ||
      (req?.headers?.authorization?.startsWith("Bearer")
        ? req.headers.authorization.split(" ")[1]
        : null);

    if (token?.startsWith("Bearer")) {
      token = token.split(" ")[1];
    }
    console.log(token,'this is token')
    if(!token){
      return res.status(401).json({message:'you are not authorized'})
    }else{
      const decoded = jwt.verify(token, process.env.SECRET_KEY_JSON_WEB_TOKEN);
      req.userId = decoded._id;
        next();
    }
  
 
  } catch (err) {
    console.error("JWT Error:", err.message);
    return res.status(401).json({ message: "رمز الدخول غير صالح" });
  }
};
