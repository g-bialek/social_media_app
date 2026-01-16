const fs = require('fs');
const path = require('path')
const model = require("./model")
const jsonController = require("./jsonController");
const jsonArray = jsonController.jsonArray
const Photo = model.Photo
const photosArray = model.photosArray
const sharp = require("sharp");

module.exports = {
    
    getMatadata : (path) => {
        return new Promise(async (resolve, reject) => {
            try {
                if (path) {
                    let meta = await sharp(path)
                        .metadata()
                    resolve(meta)
                }
                else {
                    resolve("url_not_found")
                }
        
            } catch (err) {
                reject(err.mesage)
            }
        })
    },

    rotatePhoto : (path,id) => {
        return new Promise(async (resolve, reject) => {
            try {
                if (path) {
                    let tab = path.split(`\\`)
                    let newName = tab[2]
                    console.log(newName);
                    newName = newName.substring(0,newName.length-4)
                    newName = newName + "-rotate.jpg"
                    newPath = tab[0] + "\\" + tab[1] + "\\" + newName
                    console.log(newPath)
                    await sharp(path)
                        .rotate(90)
                        .toFile(newPath);

                    const findById = jsonArray.find(el => el.id === id)
                    if(findById != null){
                        let timestamp = Date.now()
                        findById.history.push({"status":"rotate", "timestamp": timestamp, "url": newPath})
                        findById.lastChange = "rotate"
                    }
                }
                else {
                    resolve("url_not_found")
                }
        
            } catch (err) {
                reject(err.mesage)
            }
        })
    },

    greyscalePhoto : (path,id) =>{
        return new Promise(async (resolve, reject) => {
            try {
                if (path) {
                    let tab = path.split(`\\`)
                    let newName = tab[2]
                    console.log(newName);
                    newName = newName.substring(0,newName.length-4)
                    newName = newName + "-greyscale.jpg"
                    newPath = tab[0] + "\\" + tab[1] + "\\" + newName
                    console.log(newPath)
                    await sharp(path)
                        .grayscale()
                        .toFile(newPath);
                    const findById = jsonArray.find(el => el.id === id)
                    if(findById != null){
                        let timestamp = Date.now()
                        findById.history.push({"status":"greyscale", "timestamp": timestamp, "url": newPath})
                        findById.lastChange = "greyscale"
                    }
                }
                else {
                    resolve("url_not_found")
                }
        
            } catch (err) {
                reject(err.mesage)
            }
        })
    },

    tintPhoto : (path, color, id) =>{
        return new Promise(async (resolve, reject) => {
            try {
                if (path) {
                    let tab = path.split(`\\`)
                    let newName = tab[2]
                    console.log(newName);
                    newName = newName.substring(0,newName.length-4)
                    newName = newName + `-tint_${color}.jpg`
                    newPath = tab[0] + "\\" + tab[1] + "\\" + newName
                    console.log(newPath)
                    if(color == "red"){
                        await sharp(path)
                        .tint({r:255,g:0,b:0})
                        .toFile(newPath);
                        const findById = jsonArray.find(el => el.id === id)
                        if(findById != null){
                            let timestamp = Date.now()
                            findById.history.push({"status":"tint_red", "timestamp": timestamp, "url": newPath})
                            findById.lastChange = "tint_red"
                        }
                    }else if(color == "green"){
                        await sharp(path)
                        .tint({r:0,g:255,b:0})
                        .toFile(newPath);
                        const findById = jsonArray.find(el => el.id === id)
                        if(findById != null){
                            let timestamp = Date.now()
                            findById.history.push({"status":"tint_green", "timestamp": timestamp, "url": newPath})
                            findById.lastChange = "tint_green"
                        }
                    }else if(color == "blue"){
                        await sharp(path)
                        .tint({r:0,g:0,b:255})
                        .toFile(newPath);
                        const findById = jsonArray.find(el => el.id === id)
                        if(findById != null){
                            let timestamp = Date.now()
                            findById.history.push({"status":"tint_blue", "timestamp": timestamp, "url": newPath})
                            findById.lastChange = "tint_blue"
                        }
                    }
                    
                }
                else {
                    resolve("url_not_found")
                }
        
            } catch (err) {
                reject(err.mesage)
            }
        })
    }

}