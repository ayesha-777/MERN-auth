import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'
import transporter from '../config/nodemailer.js'
import {mailOptions} from '../services/emailServices.js'

export const register=async(req,res)=>{
const{name,email,password}=req.body
if(!name || !email || !password){
    return res.json ({success:false,message:'Missing Details'})
}
try {
    const existingUser=await userModel.findOne({email})
    if(existingUser){
        return res.json ({success:false,message:'User already exist'})
    }
    const hashedpassword= await bcrypt.hash(password,10)

const user= new userModel({name,email,password:hashedpassword})
await user.save();

const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7D'})



res.cookie('token',token,{
    httpOnly:true,
    secure:process.env.NODE_ENV ==='production',
    sameSite:process.env.NODE_ENV === 'production' ? 'none' :'strict',
    maxAge:7 * 24 * 60 * 60 * 1000
})


await mailOptions(user.email, user.name);

return res.json({success:true});
} catch (error) {
    res.json({success:false,message:error.message})
}}

// Login
export const login=async (req,res)=>{
const{email,password}=req.body

if(!email || !password){
    return res.json ({success:false,message:'Email and Password are required'})
}
try {
    
    const user=await  userModel.findOne({email});
    if(!user){
        return res.json({success:false,message:'user not found'}) 
    }
    
    const isMatch= await bcrypt.compare(password,user.password);

if(!isMatch){
      return res.json({success:false,message:'Invalid password'}) 
}


const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7D'})



res.cookie('token',token,{
    httpOnly:true,
    secure:process.env.NODE_ENV ==='production',
    sameSite:process.env.NODE_ENV === 'production' ? 'none' :'strict',
    maxAge:7 * 24 * 60 * 60 * 1000
})
return res.json({success:true});

} catch (error) {
}

}
// logut

export const logout=async (req,res)=>{
   try {
    res.clearCookie('token',{
          httpOnly:true,
    secure:process.env.NODE_ENV ==='production',
    sameSite:process.env.NODE_ENV === 'production' ? 'none' :'strict',
    })
return res.json({success:true,message:"Logged Out"})
   } catch (error) {
    return  res.json({success:false,message:error.message})


   } 
}

export const sendVerifyOtp=async(req,res)=>{
    try {
    //    const {userId} =req.body;
    // const userId=req.userId
const user=await userModel.findById(req.userId);
   if(!user){
            return res.json({success:false,message:"User not found"});
        }
if(user.isAccountVerified){
    return res.json({success: false, message:"Account Already Verified"})
}
const otp=String( Math.floor(100000 + Math.random() * 900000))
user.verifyOtp=otp;
user.verifyOtpExpireAt= Date.now() + 24 * 60 * 60 * 1000
await user.save();

const mailOptions={
     from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Account Verifcation OTP",
      html: `
        <h2>Your OTP is ${otp} 👋</h2>
        <p>Verify your account using this OTP</p>
      `,
}
await transporter.sendMail(mailOptions)
res.json({success:true,message:"Verification OTP is send on Email"})

    } catch (error) {
          return  res.json({success:false,message:error.message}) 
    }
}

// export const verifyEmail=async(req,res)=>{
//      const {userId,otp}=req.body;
//     //  const {otp}=req.body
//     if(!userId || !otp){
//         return res.json({success:false,message:"Missing Details"});
    
//     }
//     try{
//         const user=await userModel.findById(userId);
//     if(!user){
//         return res.json({success:false,message:'User not found'})
//     }
// if(user.verifyOtp === ''|| user.verifyOtp !== otp){
//      return res.json({success:false,message:"Invalid Otp"});
    
// }
// if(user.verifyOtpExpireAt< Date.now() ){
//      return res.json({success:false,message:"Otp Expired"});
// }
// user.isAccountVerified =true;
// user.verifyOtp='',
// user.verifyOtpExpireAt=0;
// await user.save();
//   return res.json({success:true,message:"Email verified successfully"});
//     }catch(error){
//    return res.json({success:false,message:error.message});
//     }
// }

export const verifyEmail = async(req,res)=>{
    const { otp } = req.body;

    if(!otp){
        return res.json({success:false,message:"Missing OTP"});
    }

    try{
        const user = await userModel.findById(req.userId); // ✅ FIX

        if(!user){
            return res.json({success:false,message:'User not found'});
        }

        if(user.verifyOtp === '' || user.verifyOtp !== String(otp)){
            return res.json({success:false,message:"Invalid Otp"});
        }

        if(user.verifyOtpExpireAt < Date.now()){
            return res.json({success:false,message:"Otp Expired"});
        }

        user.isAccountVerified = true;
        user.verifyOtp = '';
        user.verifyOtpExpireAt = 0;

        await user.save();

        return res.json({success:true,message:"Email verified successfully"});
    }catch(error){
        return res.json({success:false,message:error.message});
    }
}


// check  if the user is authenticated
export const isAuthenticated=async (req,res)=>{
try {
     return  res.json({success:true}) 
    }
 catch (error) {
     return res.json({success:false,message:error.message}) 
     }
}
// Resend otp
export const sendResetOtp = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.json({ success: false, message: "Email is required" });
    }

    try {
        const user = await userModel.findOne({ email: email.trim() });

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;

        await user.save();

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: "Password Reset OTP",
            html: `
                <h2>Your OTP for resetting your password is ${otp}</h2>
                <p>Use this OTP to proceed with resetting your password</p>
            `,
        });

        return res.json({ success: true, message: "OTP sent to your Email" });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

// new password
export const resetPassword = async (req, res) => {

    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
        return res.json({ success: false, message: "email, OTP and new password are required" });
    }

    try {
        const user = await userModel.findOne({ email: email.trim() });

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        // 🔥 FIXED OTP CHECK (IMPORTANT)
        if (
            !user.resetOtp ||
            user.resetOtp !== String(otp).trim()
        ) {
            return res.json({ success: false, message: "Invalid Otp" });
        }

        // expiry check
        if (user.resetOtpExpireAt < Date.now()) {
            return res.json({ success: false, message: "Otp Expired" });
        }

        // password hash
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOtp = "";
        user.resetOtpExpireAt = 0;

        await user.save();

        return res.json({
            success: true,
            message: "Password has been reset successfully"
        });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};