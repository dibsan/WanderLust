const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const {listingSchema,reviewSchema}=require("../schema.js");
const ExpressError=require("../utils/ExpressError.js");
const Listing=require("../models/listing.js");
// const {isLoggedIn}=require("../middleware.js");
const middleware = require("../middleware.js");
// console.log("Imported middleware:", middleware);
const isLoggedIn = middleware.isLoggedIn;
const isOwner=middleware.isOwner;
const listingController=require("../controller/listings.js");
const multer  = require('multer');
const {storage}=require("../cloudConfig.js");
const upload = multer({storage});
const validateListing=(req,res,next)=>{
    let{error}=listingSchema.validate(req.body);
    if(error)
    {
        let errmsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errmsg);
    }
    else{
        next();
    }
 };

router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn,upload.single("listing[image]"),validateListing,wrapAsync(listingController.createListing));

router.get("/new",isLoggedIn,listingController.renderNewform);

router.route("/:id")
.get(wrapAsync(listingController.showlisting))
.put(isLoggedIn,isOwner,upload.single("listing[image]"),validateListing,wrapAsync(listingController.updatelisting))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.deletelisting));

router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.editlisting));

module.exports=router;