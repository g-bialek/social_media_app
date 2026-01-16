const fs = require('fs');
const path = require('path')
const model = require("./model")
const jsonController = require("./jsonController");
const jsonArray = jsonController.jsonArray
const Photo = model.Photo
const photosArray = model.photosArray

module.exports = {
    
    add:(fields, files) =>{
        return new Promise((resolve, reject) => {
            try {
                const uploadPath = path.dirname(__dirname) + "\\uploads"
                //console.log("UPPATCH");
                //console.log(uploadPath)
                let pomSlice = 0;
                for(let x=files.file.path.length-1; x>0; x--){
                    //console.log(files.file.path[x])
                    if(files.file.path[x] == "\\"){
                        //console.log(x)
                        pomSlice = files.file.path.length-1 - x
                        x = 0;
                        break;
                        
                    }
                }
                // console.log(files.file.path.slice(-39))
                // console.log(files.file.path.slice(-pomSlice))
                let fileName = files.file.path.slice(-pomSlice)+".jpg"
                try {
                    if (!fs.existsSync(uploadPath+`\\${fields.album}`)) {
                      fs.mkdirSync(uploadPath+`\\${fields.album}`);
                      fs.rename(files.file.path,uploadPath+`\\${fields.album}`+"\\"+fileName, ()=>{
                        console.log("FILE SAVE")
                        jsonController.add(fields,files)
                      })
                    }else{
                        console.log("EXISTS " + fields.album);
                        fs.rename(files.file.path,uploadPath+`\\${fields.album}`+"\\"+fileName, ()=>{
                            console.log("FILE SAVE")
                            jsonController.add(fields,files)
                          })
                    }
                } catch (err) {
                    console.error(err);
                    
                }
            }
            catch (ex) {
                reject(ex)
            }
        })
    },

    deletePhotoFile: (id) => {
        console.log(id)

        //console.log(photosArray);
        

      
                const uploadPath = path.dirname(__dirname) + "\\uploads"
                //console.log("UPPATCH");
                //console.log(uploadPath)
                const findById = photosArray.find(el => el.fileID == id)
                console.log(findById);
                let albName = findById.albName
                let delPath = findById.filePath
                let good = true
                delPath = delPath.substring(7)
               
                    if (fs.existsSync(uploadPath+`\\${albName}`)) {
                      fs.unlink(uploadPath+`${delPath}`, function(err){
                        console.log(err);
                        good = false
                      })
                    }
                    if(good){
                        let pomArr = []
                        let pomPos = []
                        for(let i=0;i<photosArray.length;i++){
                            if(photosArray[i].fileID != id){
                                pomArr.push(photosArray[i]);
                            }else{
                                pomPos = i
                            }
                        }
                        model.photosArray = pomArr
                        console.log(photosArray.length);
                        console.log("SUCCES")
                        jsonController.deletePhoto(id)
                        return "DEL"
                    }else{
                        return "NDEL"
                    }
                    
               
        


        // if(pomArr.length < jsonArray.length){

        //     jsonController.deletePhoto(id)
        //     return "DEL"
        // }else{
        //     return "NDEL"
        // }
        
    },

    getAll:() =>{
        return photosArray
    }
}