import fs from "fs"
import path from "path"

function deleteFileInFolder(folderPath){
    const __dirname = path.dirname(new URL(import.meta.url).pathname);
    const absoluteFolderPath = path.resolve(folderPath);
    console.log("folderPath",absoluteFolderPath)
    fs.readdir(absoluteFolderPath, (err,files)=>{
        if(err){
            console.log(err)
        }
        files.forEach((file)=>{
            const filePath = path.join(folderPath,file)
            fs.stat(filePath, (err,stats)=>{
                if(err){
                    console.log(err)
                    return;
                }

                if(stats.isDirectory()){
                    deleteFileInFolder(filePath)
                }else{

                    fs.unlink(path.join(absoluteFolderPath, file), (err)=>{
                        if(err){
                            console.log(err)
                        }
                    })
                }
            });
        })
    })
}

export default deleteFileInFolder;