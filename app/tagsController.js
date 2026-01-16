const model = require("./model")
const rawTagsArray = model.rawTagsArray
const utils = require("./utils")

let tagsArray = []

function createObjTags(){
    for(let i=0; i<rawTagsArray.length-1;i++){
        tagsArray.push({"id": i+1, "name":rawTagsArray[i], "popularity":Math.floor(Math.random() * 100000) + 1})
    }
}

createObjTags()

module.exports = {
    getRaw: ()=>{
        return rawTagsArray;
    },

    getTags: ()=>{
        return tagsArray;
    },

    getTagById: (id)=>{
        return tagsArray[id-1]
    },

    addTag: (name, popularity)=>{
        let isNew = true

        let data = tagsArray.find(el => el.name === name)
        console.log(data);
        if(data != null || data != undefined){
            isNew = false
        }

        if(isNew){
            let id = tagsArray.length+1
            let newTag = {"id": id, "name": name, "popularity": popularity}
            tagsArray.push(newTag)
            rawTagsArray.push(name)
            return "NEW"
        }else{
            return "OLD"
        }
       
    },

    checkTag: (name, popularity) =>{
        
    }
}