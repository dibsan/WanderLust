if(process.env.NODE_ENV!=="production")
{
    require("dotenv").config();
}
const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path = require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");
const Listing=require("./models/listing.js");
const Review=require("./models/review.js");
const listings=require("./routes/listing.js");
const reviews=require("./routes/review.js");
const UserRouter=require("./routes/user.js");
const ExpressError=require("./utils/ExpressError.js");
const dbURL=process.env.ATLASDB_URL;
const wrapAsync=require("./utils/wrapAsync.js");
const {listingSchema,reviewSchema}=require("./schema.js");
async function main()
{
     await    mongoose.connect(dbURL);
}
main().then(()=>{
    console.log("Connected Successfully");
})
.catch((err)=>{
    console.log(err);
});
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'/public')));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));
const store=MongoStore.create({
    mongoUrl:dbURL,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*60*60,
});

store.on("error",()=>{
    console.log(err);
});
const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
    },
}
app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
app.use((req,res,next)=>{
    res.locals.success=req.flash("success") || [];
    res.locals.error=req.flash("error")|| [];
    res.locals.Usercheck=req.user;
    next();
});

// app.get("/",(req,res)=>{
// res.send("I am root File");

// });

 app.use("/listings",listings);
 app.use("/listings/:id/reviews",reviews);
 app.use("/",UserRouter);

// app.get("/listings",wrapAsync(async (req,res)=>{

//     const listings=await Listing.find({});
//     res.render("listings/index.ejs",{listings});

// }));

// app.get("/listings/new",(req,res)=>{

//     res.render("listings/new.ejs");
// })
// ;
// app.get("/listings/:id",wrapAsync(async(req,res)=>{

//     let{id}=req.params;
//     const listing=await Listing.findById(id).populate("reviews");
//     res.render("listings/show.ejs",{listing});
// }));


// app.get("/listings/:id/edit",wrapAsync(async(req,res)=>{

//     let {id}=req.params;
//     const listing=await Listing.findById(id);
//     res.render("listings/edit.ejs",{listing});
// }));
// app.put("/listings/:id",wrapAsync(async(req,res)=>{
//     let {id}=req.params;
//     await  Listing.findByIdAndUpdate(id,{...req.body.listing});
//     res.redirect(`/listings/${id}`);
// }));


// app.delete("/listings/:id",wrapAsync(async(req,res)=>{
// let {id}=req.params;
// await Listing.findByIdAndDelete(id);
// res.redirect("/listings");
// }));

// app.post("/listings",validateListing,wrapAsync(async(req,res,next)=>{

//     // let{title,description,image,price,country,location}=req.body;
//     // let listing=req.body;
//     // console.log(listing);

//     listingSchema.validate(req.body);
//     const listing=new Listing(req.body.listing);
//      await listing.save();
//      res.redirect("/listings");
// }));




// app.get("/listings",async (req,res)=>{
//  let samplelisting=new Listing({
//     title:"Paradise House",
//     description:"Near East Coast",
//     price:10000, 
//     location:"Monacco",
//     country:"Monacco"
//  });
//  await samplelisting.save();
//  res.send("Listing Created");
// });


app.all("/{*splat}",(req,res,next)=>{
    next(new ExpressError(404,"Page not Found"));
});

app.use((err,req,res,next)=>{
    let {statusCode=500,message=" Message Not Found "}=err;
    // res.status(statusCode).send(message);
    // res.render("error.ejs",{message});
    res.status(statusCode).render("error.ejs",{message});
});
app.listen(8080,()=>{
    console.log("Running on port 8080");
});

