const mongoose=require("mongoose");
const Data=require("./data.js");
const Listing =require("../models/listing.js");

const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";

main()
.then(()=>{
    console.log("Connected Successfully");
}
)
.catch((err)=>{
    console.log(err);
})
;
async function main()
{
    await mongoose.connect(MONGO_URL);
}



const initDB=async()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner:"6b2842f88832faa833e4bcf8"}));
    await Listing.insertMany(initData.data);
    console.log("Data was Inserted");
};
initDB();
