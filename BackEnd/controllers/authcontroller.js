import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

export const register = async (req,res)=> {
    const{name,telephone,email,password}=req.body;
    if(!name || !telephone || !email || !password){
        return res.status(400).json({message:"Please fill all the fields"});
    }

    try{  

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }


        const hashedPassword = await bcrypt.hash(password, 10);// Hash the password 

        const user = new User({
            name,
            telephone,
            email,
            password: hashedPassword // Store the hashed password
        });

        await user.save(); // Save the user to the database 
        
        const token = jwt.sign({id : user._id}, process.env.JWT_SECRET,{expiresIn:"30d"}); // Create a JWT token
        res.cookie("token", token,{
            httpOnly: true, // Make the cookie HTTP only
            secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
            sameSite: process.env.NODE_ENV === 'production' ? 'none': 'strict',// Prevent CSRF attacks | NONE if we run back and front on different domains
            maxAge: 30 * 24 * 60 * 60 * 1000 // Cookie expiration time (30 days)

            });
         res.status(200).json({ message: "Registration successful" });
    }
    catch(error){
        console.error(error);
        return res.status(500).json({message:"Internal server error"});
    }
}
export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Please fill all the fields" });
    }

    try {
        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email address" });
            //return res.json({ success : false, message: "Invalid email address" });
        }

        // Compare password with hashed password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid credentials" });
        } 

        // Create JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" });

        // Set cookie with token
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 30 * 24 * 60 * 60 * 1000 // Cookie expiration time (30 days)
        });

        res.status(200).json({ message: "Login successful" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const logout = async (req, res) => {
    try {
        // Clear the cookie
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict'
        });

        res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}