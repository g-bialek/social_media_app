class Photo{
    constructor(albName, fileName, filePath, fileID, orginalName, lastChange,history, tags ){
        this.albName = albName 
        this.fileName = fileName 
        this.filePath = filePath 
        this.fileID = fileID 
        this.orginalName = orginalName 
        this.lastChange = lastChange 
        this.history = history 
        this.tags = tags
    }

    getData(){
        console.log(this.albName)
        console.log(this.fileName)
        console.log(this.filePath)
    }
}

let photosArray = []

let rawTagsArray = [
    "#love",
    "#instagood",
    "#fashion",
    "#photooftheday",
    "#art",
    "#photography",
    "#instagram",
    "#beautiful",
    "#picoftheday",
    "#nature",
    "#happy",
    "#cute",
    "#travel",
    "#style",
    "#followme",
    "#tbt",
    "#instadaily",
    "#repost",
    "#like4like",
    "#summer",
    "#beauty",
    "#fitness",
    "#food",
    "#selfie",
    "#me",
    "#instalike",
    "#girl",
    "#friends",
    "#fun",
    "#photo"
]

module.exports = {Photo, photosArray, rawTagsArray};