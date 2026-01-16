const tagsController = require("./tagsController")

const tagsRouter = async(req,res) => {
    switch(req.method){
        case "GET":
            if(req.url == "/api/tags/raw"){
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(tagsController.getRaw(),null,2));
                return;
            } 
            else if(req.url === "/api/tags"){
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(tagsController.getTags(),null,2));
                return;
            }  
            else if(req.url.match(/\/api\/tags\/([0-9]+)/)){
                let id = req.url.slice(10, req.url.length)
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(tagsController.getTagById(id),null,2));
                return;
            }
        case "POST":
            if(req.url == "/api/tags"){
                let data = await getRequestData(req);
                data = JSON.parse(data)
                console.log(data);
                let isNew = tagsController.addTag(data.name, data.popularity)
                console.log(isNew)
                if(isNew === "NEW"){
                    res.writeHead(201, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ data}, null, 2));
                }else{
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end("Taki tag już istnieje");
                }
                return;
            }
    }
}

module.exports = tagsRouter