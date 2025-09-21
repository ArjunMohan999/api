const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        reqired: true,
    }
},
{timestamps: true}
);

const User = mongoose.model('usr', userSchema);

module.exports = User;