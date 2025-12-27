import jwt from "jsonwebtoken";

const auth = (roles=[])=>{
  return (req,res,next)=>{
    const token = req.headers.authorization?.split(" ")[1];
    if(!token) return res.status(401).json({msg:"No token!"});

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if(roles.length && !roles.includes(decoded.role))
        return res.status(403).json({msg:"Access denied"});

      req.user = decoded;
      next();
    }
    catch {
      res.status(400).json({msg:"Invalid token"});
    }
  }
}

export default auth;
