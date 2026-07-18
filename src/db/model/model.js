import {mongoose} from "mongoose"

const schema = new mongoose.Schema({
    image:String,
    caption:String,
    _fileID:String
});

export const model = mongoose.model("Post",schema);