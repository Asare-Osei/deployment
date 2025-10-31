require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());  // for data in/out


app.get("/",(req,res) =>{
res.send("TODO API is ready!")


});









const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`API alive on ${PORT}`));