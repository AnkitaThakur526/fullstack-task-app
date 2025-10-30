const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const UserSchema = new Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type: String, required: true, unique: true
    },
    password: {
        type: String, required: true 
    }
});
UserSchema.pre('save',async function(next) {
    if(!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt);
    next();
});

UserSchema.methods.matchPassword = async function(enterPassword){
    return await bcrypt.compare(enterPassword,this.password);
};

UserSchema.methods.getSignedJwtToken = function(){
    return jwt.sign({id:this._id},process.env.JWT_SECRET,{
        expiresIn:'1h'
    });
};

module.exports = mongoose.model('User',UserSchema);