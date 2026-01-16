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



const imageRouter = async (req, res) => {

    switch(req.method){
        case "GET":
            if(req.url == "/api/photos"){
                //POBRANIE JSON WSZYSTKICH ZDJĘĆ
                let photosJSON = jsonController.getAll()
                //console.log(photosJSON);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(jsonController.getAll(),null,2));
                return;
            }else if(req.url.match(/\/api\/photos\/([0-9]+)/)){
                //POBRANIE JSON ZDJĘCIA PO ID
                getId = req.url.slice(12,req.url.length)
                console.log(getId);
                let exist = jsonController.getOne(getId)
                console.log("\n ROUTER----")
                console.log(exist)
                if(exist != "dontexists"){
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(exist,null,2));
                    return;
                }else{
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end("Zdjęcie o podanym id nie istnieje, spróbuj ponownie");
                    return;
                }
                
            }else if(req.url.match(/\/api\/photos\/tags\/([0-9]+)/)){
                getId = req.url.slice(17,req.url.length)
                console.log(getId);
                let exist = jsonController.getOne(getId)
                
                if(exist != "dontexists"){
                    let createList = {id: exist.id, tags: exist.tags}
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(createList,null,2));
                    return;
                }else{
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end("Zdjęcie o podanym id nie istnieje, spróbuj ponownie");
                    return;
                }
            }
        case "POST":
            //WYSŁANIE ZDJĘCIA NA SERWER
            if(req.url == "/api/photos"){
                console.log(req.url)
                
                const form = formidable({ multiples: true });

                form.parse(req, (err, fields, files) => {
                if (err) {
                    res.writeHead(err.httpCode || 400, { 'Content-Type': 'text/plain' });
                    res.end(String(err));
                    return;
                }
                //console.log(req)
                //console.log(fields.album)
                console.log(files.file.path)
                //fileController.add(id, fields.album, files.name, files.path, "orginalName", "orginal", [{"status": "orginal", "lastModifiedData" : "lastModifiedDate"}])
                fileController.add(fields, files)

                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ fields, files }, null, 2));
                });

                
                return;
                
                
            }
        case "DELETE":
            if(req.url.match(/\/api\/photos\/([0-9]+)/)){
                //USUNIĘCIE ZDJĘCIA PO ID
                getId = req.url.slice(12,req.url.length)
                //console.log(getId);
                let exist = fileController.deletePhotoFile(getId)
                console.log(exist);
                if(exist == "DEL"){
                    res.writeHead(200, { 'Content-Type': 'text/plain' });
                    res.end("Zdjęcie o podanym id usunięte!");
                    return;
                }else{
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end("Zdjęcie o podanym id nie istnieje, spróbuj ponownie");
                    return;
                }
            }
        
        case "PATCH":
            if(req.url == "/api/photos"){
                //PATCH ZDJĘCIA
                let data = await getRequestData(req);
                data = JSON.parse(data)
                let exist = patchOne(data.id,data.status)
                if(exist != "dontexists"){
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(exist,null,2));
                    return;
                }else{
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end("Zdjęcie o podanym id nie istnieje, spróbuj ponownie");
                    return;
                }
            }else if(req.url == "/api/photos/tags"){
                let data = await getRequestData(req);
                data = JSON.parse(data)
                console.log(data);
                //let exist = tagsControll
                tagsController.addTag(data.name, data.popularity)
                addOk = addOneTag(data.id, data.name, data.popularity);
                if(addOk != "dontexists"){
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(addOk,null,2));
                    return;
                }else{
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end("Zdjęcie o podanym id nie istnieje, spróbuj ponownie");
                    return;
                }
            }else if(req.url == "/api/photos/tags/mass"){
                let data = await getRequestData(req);
                data = JSON.parse(data)
                console.log(data)

                let tags = data.tags
                let id = data.id

                let photoEx = jsonController.getOne(id)
                if(photoEx != "dontexists"){
                    tags.forEach(el => addTag(el.name, el.popularity))
                    tags.forEach(el => addOneTag(id, el.name, el.popularity))
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(photoEx,null,2));
                    return;
                }else{
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end("Zdjęcie o podanym id nie istnieje, spróbuj ponownie");
                    return;
                }  
            }

    }
}

module.exports = imageRouter