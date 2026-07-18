import {connectDB} from "./src/db/db.js";
import {app} from "./src/app.js"

connectDB();

app.listen("8080",()=>{
    console.log("Server started on Port:8080");
    
})