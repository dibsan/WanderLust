const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const reviewSchema= new Schema({
    comment:String,
    rating:{
        type:Number,
        min:1,
        max:5
    },
    createdAt:{
        type:Date,
        default:Date.now()
    },

    author:{
        type:Schema.Types.ObjectId,
        ref:"User",

    }

});
console.log("Author is Created");
// module.exports=mongoose.model("Review",reviewSchema);

console.log("Review model created");

const Review = mongoose.model("Review", reviewSchema);

console.log("Exporting:", typeof Review);

module.exports = Review;

