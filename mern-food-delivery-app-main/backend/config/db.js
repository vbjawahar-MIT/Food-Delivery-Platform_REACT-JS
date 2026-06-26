import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect('mongodb://arivazhagnbe:h0C729NVsISVw2nT@cluster0-shard-00-00.wtrqo.mongodb.net:27017,cluster0-shard-00-01.wtrqo.mongodb.net:27017,cluster0-shard-00-02.wtrqo.mongodb.net:27017/food?ssl=true&replicaSet=atlas-db5enu-shard-0&authSource=admin&appName=Cluster0').then(()=>{
       console.log('DB connected') ;
    })
}