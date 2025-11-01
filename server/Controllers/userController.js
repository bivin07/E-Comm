
const jwt = require('jsonwebtoken');
const User = require('../Model/user');
const bcrypt = require('bcryptjs');


const register = async (req, res) => {
    const {name, email, password ,role} = req.body; 
      console.log("Register API hit", req.body); 
    try{
        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res.status(400).json({message: "User already exists"});
        }
            const hasshedPassword = await bcrypt.hash(password, 10);
            const newUser =new User({
                name,
                email,
                password:hasshedPassword,
                role
            }) 
            await newUser.save(); 
            res.status(201).json({ success: true,   message: "User registered successfully"});
    } catch(err) {
        res.status(500).json({ success: false,  message: "Internal server error"});
        console.error(err);
    }
    }              

  const login = async (req, res) => {
   const{email,password} = req.body;
        try {
            const existingUser = await User.findOne({email});
            if(!existingUser) {
                return res.status(400).json({ success:false, message: "User does not exist"})
                }
                const ismatch = await bcrypt.compare(password, existingUser.password);
            if(!ismatch) {
                return res.status(400).json({success:false,  message: "Invalid credentials"});
            }
         const token =jwt.sign({id: existingUser._id,role:existingUser.role}, process.env.JWT_SECRET, {expiresIn: '1h'});
         const {  password: _, ...userWithoutPassword } = existingUser._doc;
            res.status(200).json({ success:true,  message: "Login successful", 
                user: userWithoutPassword,
                token

            });    
         
        } catch(err) {
             console.error("Login error:", err);
            res.status(500).json({  success:false, message: "Internal server error"});
        }
    }    



module.exports ={login,register}


//  exports.getProfile = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id).select("-password");
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };



