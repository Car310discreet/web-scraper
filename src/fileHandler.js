import fs from 'fs';

const writeToFile = async (filename,data) => {
    console.log(`size of data: ${data.length}`);
    const jsonData = JSON.stringify(data,null,2);

    fs.writeFile(filename,jsonData,'utf-8',(err)=>{
        if(err){
            console.log(err.message);
        }
        else{
            console.log('file created');
        }
    });
};

export default writeToFile;