const mongoose = require("mongoose");
const Schema = mongoose.Schema;
 

const TaskSchema = new Schema({
   title: { type: String, required: true },
   description: String,
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true , timestamps: true }

});

module.exports = mongoose.model('Task', TaskSchema);