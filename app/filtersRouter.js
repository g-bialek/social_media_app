const fs = require("fs")
const formidable = require('formidable');
const fileController = require("./fileController");
const jsonController = require("./jsonController");
const jsonArray = jsonController.jsonArray
const utils = require("./utils")
const { timeStamp } = require("console");
const { patchOne, addOneTag } = require("./jsonController");
const tagsController = require("./tagsController");
const { addTag } = require("./tagsController");
const sharp = require("sharp");
const filtersController = require("./filtersController")


const filtersRouter = async (req, res) => {

    switch(req.method){
        case "GET":
            if(req.url.match(/\/api\/filters\/metadata\/([0-9]+)/)){
                getId = req.url.slice(22,req.url.length)
                console.log(getId);

                path = jsonController.getPhotoPath(getId)
                console.log(path);

                if(path != "brak"){
                    metadata = await filtersController.getMatadata(path)
                    console.log(metadata)

                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(metadata,null,2));
                    return;
                }else{
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end("Nie znaleziono zdjęcia o podnym id");
                    return;
                }

                
            }
           
        case "PATCH":
            if(req.url == "/api/filters"){
                //PATCH ZDJĘCIA
                let data = await getRequestData(req);
                console.log(data);
                data = JSON.parse(data)
                
                let id = data.id
                let name = data.name
                let color = data.color

                console.log(id);
                console.log(name);

                path = jsonController.getPhotoPath(id)
                console.log(path);

                if(path != "brak"){

                    if(name == "rotate"){
                        let ret = await filtersController.rotatePhoto(path, id)
                        
                    }else if(name == "greyscale"){
                        let ret = await filtersController.greyscalePhoto(path, id)
                        
                    }else if(name == "tint"){
                        let ret = await filtersController.tintPhoto(path, color, id)
                        
                    }

                    metadata = await filtersController.getMatadata(path)
                    console.log(metadata)
                    
                    let exist = jsonController.getOne(id)
                    console.log("\n ROUTER----")
                    console.log(exist)
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(exist,null,2));
                    return;  
                   
                    
                }else{
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end("Nie znaleziono zdjęcia o podnym id");
                    return;
                }
            }
    }
}

module.exports = filtersRouter