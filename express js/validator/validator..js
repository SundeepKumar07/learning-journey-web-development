exports.validate = (req, res, next)=>{
    const { name, phone, email } = req.body;
    if(!name || !phone ||!email){
        return res.status(400).json({error: "All fields must be filled!"});
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format!" });
    }
    
    next();
}