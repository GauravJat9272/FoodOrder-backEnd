import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      'mongodb+srv://gaurav9272:gaurav9272@cluster0.nllskhx.mongodb.net/food-del'
    )
    .then(() =>console.log("DB Connected"));
};