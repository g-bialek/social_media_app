const model = require("./model")
const Photo = model.Photo
const photosArray = model.photosArray
const fileController = require("./fileController");
const { deletePhotoFile } = require("./fileController");

let jsonArray = []

module.exports = {
    jsonArray, 
    add: (fields,files)=>{
        let id = Date.now()  

        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        today = yyyy + '-' + mm + '-' + dd+"T"+today.getHours()+":"+today.getMinutes()+":"+today.getSeconds()+"."+today.getMilliseconds()+"Z";


        let pomSlice = 0;
        for(let x=files.file.path.length-1; x>0; x--){
            if(files.file.path[x] == "\\"){
                console.log(x)
                pomSlice = files.file.path.length-1 - x
                x = 0;
                break;
                
            }
        }
        let fileName = files.file.path.slice(-pomSlice)+".jpg"      
        let photo = new Photo(fields.album, files.file.name,`uploads\\\\${fields.album}\\\\${fileName}` , id,files.file.name, "orginal", [{"status": "orginal", "timestamp" : `${today}`}], [])
        let photoJSONStr = `{"id":"${photo.fileID}", "album":"${photo.albName}", "orginalName":"${photo.orginalName}", "url":"${photo.filePath}", "lastChange":"${photo.lastChange}",\n "history":${JSON.stringify(photo.history)}, \n "tags": ${JSON.stringify(photo.tags)}}`
        //console.log(JSON.parse(photoJSONStr))
        let photoJSON = JSON.parse(photoJSONStr)
        jsonArray.push(photoJSON)
        //console.log(jsonArray)
        photosArray.push(photo)
        //console.log(photosArray)
    },

    getAll: ()=>{
        if(jsonArray.length == 1){
            return jsonArray[0]
        }else{
            return jsonArray
        }
    },

    getOne: (id)=>{
        console.log("\n FUNCTION")
        console.log(id)
        console.log(jsonArray)
        const findById = jsonArray.find(el => el.id === id)
        console.log(findById)
        if(findById != null){
            return findById
        }else if(findById == null){
            return "dontexists"
        }
    },

    patchOne: (id, status) =>{
        console.log(id)
        console.log(status)
        const findById = jsonArray.find(el => el.id === id)
        if(findById != null){
            let timestamp = Date.now()
            findById.history.push({"status":status, "timestamp": timestamp})
            findById.lastChange = status
            return findById
        }else if(findById == null){
            return "dontexists"
        }
    },

    deletePhoto: (id)=>{
        console.log(id)
        let pomArr = []
        let pomPos = 0

        for(let i=0;i<jsonArray.length;i++){
            if(jsonArray[i].id != id){
                pomArr.push(jsonArray[i]);
            }else{
                pomPos = i
            }
        }
        jsonArray = pomArr
        console.log(jsonArray)
    },

    addOneTag(id, name, popularity){
        console.log(id)
        console.log(name)
        console.log(popularity)
        const findById = jsonArray.find(el => el.id === id)
        if(findById != null){
            let tagsList = findById.tags
            const checkTags = tagsList.find(el => el.name === name);
            if(checkTags == undefined){
                findById.tags.push({name:name, popularity:popularity})
                return findById
            }else{
                return findById
            }
        }else if(findById == null){
            return "dontexists"
        }
    },

    getPhotoPath(id){
        console.log(id)
        const findById = jsonArray.find(el => el.id === id)
        if(findById != undefined){
            return findById.url
        }else{
            return "brak"
        }
       
    }
}

// let id = Date.now()        
// let photo = new Photo(fields.album, files.file.name, files.file.path, id,"orginalName", "orginal", [{"status": "orginal", "lastModifiedData" : "lastModifiedDate"}])
// photosArray.push(photo)
// console.log(photosArray.length)