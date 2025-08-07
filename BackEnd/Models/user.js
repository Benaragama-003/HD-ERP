import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name:{type: String, required: true},
    telephone: {type: Number, required: true, unique: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    verifyOTP: {type: String, default: ''},
    verifyOTPexpire: {type: Date, default: null},// Field to store the expiration time of the OTP
    isVerified: {type: Boolean, default: false}, // Field to check if the user is verified
    resetOTP: {type: String, default: ''},
    resetOTPexpire: {type: Date, default: null}, // Field to store the expiration time of the reset OTP
    isAdmin: {type: Boolean, default: false},
})  
const User = mongoose.model.user || mongoose.model('User', userSchema);

export default User;