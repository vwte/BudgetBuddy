const mongoose = require('mongoose');
const ExpensesSchema=new mongoose.Schema({
    userID:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    descrption:String,
    amount:Number,
    category:String,
    date:{type:Date,default:Date.now}
});

module.exports=mongoose.model('Expense',ExpensesSchema);
