const Listing=require("./models/listing");
const ExpressError=require("./utils/ExpressError.js");
const {listingSchema,reviewSchema}=require("./schema.js");
const Review=require("./models/review.js");
module.exports.isLoggedIn=(req,res,next)=>{

 if(!req.isAuthenticated())
    {
        req.flash("error","Register Yourself");
        return   res.redirect("/login");

    }
    next();

};

// console.log("Middleware file loaded");
// console.log("Middleware exports:", module.exports);



module.exports.isOwner=async (req,res,next)=>{

console.log("isOwner middleware is running");

try{
const {id}=req.params;

const listing=await Listing.findById(id);
    if(!listing)
    {
        req.flash("error","Listing doesn't exist");
        return res.redirect("/listings");
    }

   


    if(!listing.owner|| String(listing.owner)!==String(req.user._id))
    {
        req.flash("error","You Dont have permission");
        return  res.redirect(`/listings/${id}`);
    }

    next();


}
catch(err)
{
    next(err);
}
};

module.exports.isReviewAuthor=async(req,res,next)=>{
console.log("AuthoR Middleware Running");
const {id,reviewId}=req.params;
const review=await Review.findById(reviewId);

if(String(review.author)!==String(req.user._id))
{
    req.flash("error","You are Dont have Permission");
    return res.redirect(`/listings/${id}`);
}
next();

};