import express from "express"
import { model } from "./db/model/model.js"
import multer, { memoryStorage } from "multer"
import uploadFile from "./services/storage.service.js"
import {deleteFile} from "./services/storage.service.js"
import cors from "cors"



export const app = express();

const upload = multer({ storage: memoryStorage() });

app.use(express.json());//middleware for parsing JSON type req 
app.use(cors())


app.post("/post", upload.single("image"), async (req, res) => {
    console.log("Post req came");
    
    const response = await uploadFile(req.file.buffer,req.file.originalname);

    console.log(req.body.caption);
    
    const post =  await model.create({
        image : response.url,
        caption : req.body.caption,
        _fileID :response.fileId
    })

    res.status(201).json({message:"Post created successfully",
        post,
    });
    
})

app.get("/post",async(req,res)=>{

    const posts = await model.find();
    console.log("GET req came");
    
    res.status(200).json({message:"Your all Posts",
        posts
    });
})

app.delete("/post", async (req, res) => {
    const { id, fileid } = req.body;
    console.log("Del req came");
    

    try {
        console.log(fileid);
        console.log(req.body);
        console.log(id);
        
        const resp = await deleteFile(fileid);
        console.log("sasaas");
        

        await model.findByIdAndDelete(id);

        res.status(200).json({
            message: "File deleted successfully",
            resp
        });
    } catch (err) {
        res.status(500).json({
            message: "Delete failed",
            error: err.message
        });
    }
});