import imagekit, { toFile } from "@imagekit/nodejs"
import "dotenv/config"

const client = new imagekit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KET
})



async function uploadFile(buffer, filename) {

    const file = await toFile(buffer,filename)

    const response = await client.files.upload({
        file,
        fileName: filename,
    });
    return response;
}

export async function deleteFile(id) {
    try{
        const res = await client.files.delete(id);
        console.log(res);
        
        return res;
    }
    catch(err){
        console.error(err);
    }

}

export default  uploadFile;