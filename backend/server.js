const express= require('express');
const app = express();
const port = process.env.PORT||5000;
//data pass
app.get('/',(reg,res)=> {
    res.send("hello world");
});
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});