function logFilePaths() {
    const file = __filename;
    const dir = __dirname;
    console.log(`{File:"${file}", Dir:"${dir}"}`);
}

logFilePaths();


const path = require('path');

function logFilePaths() {
    const file = __filename;
    const dir = __dirname;
    console.log(`{File:"${file}", Dir:"${dir}"}`);
}

function getFileName(filePath) {
    return path.basename(filePath);
}

function buildPathFromObject(pathObject) {
    return path.format(pathObject);
}

function parsePath(filePath) {
    return path.parse(filePath);
}

const inputObject = { dir: "/folder", name: "app", ext: ".js"};
const builtPath = buildPathFromObject(inputObject);

console.log(`"${builtPath}"`);


const path2 = require("node:path");

console.log(path.extname(__filename));



console.log(path.parse(__dirname));
console.log(path.format(
  {
  root: 'C:\\',
  dir: 'C:\\',
  base: 'assignment',
  ext: '',
  name: 'assignment'

}
));



console.log(path.isAbsolute('C:\\week1\\playing.js'));



const path3 = require('path');

const joinSegments3 = (...segments) => {
    return path3.join(...segments);
}

const segments3 = ["src", "components", "App.js"];
const joinedPath3 = joinSegments3(...segments3);

console.log(`"${joinedPath3}"`);



const path4 = require('path');

const resolvePath4 = (basePath, relativePath) => {
  
    return path4.resolve(basePath, relativePath);
}

const basePath4 = "/home/user/project/src";
const relativePath4 = "./index.js";
const absolutePath4 = resolvePath4(basePath4, relativePath4);


console.log(`"${absolutePath4}"`);



const path5 = require('path');

const joinPaths5 = (path1, path2) => {
    return path5.join(path1, path2);
}

const pathSegment1_5 = "/folder1";
const pathSegment2_5 = "folder2/file.txt";
const joinedPath5 = joinPaths5(pathSegment1_5, pathSegment2_5);

console.log(`"${joinedPath5}"`);




const path6 = require('path');
const fs6 = require('fs');

const deleteFileAsync6 = (filePath) => {
    fs6.unlink(filePath, (error) => {
        const fileName = path6.basename(filePath);
        if (!error || error.code === 'ENOENT') {
            console.log(`The ${fileName} is deleted.`);
        } else {
            console.log(`Error: Failed to delete ${fileName}.`);
        }
    });
};

const inputPath6 = "/path/to/file.txt";
deleteFileAsync6(inputPath6);



const path7 = require('path');
const fs7 = require('fs');

const createFolderSync7 = (folderPath) => {
    try {
        fs7.mkdirSync(folderPath, { recursive: true });
        console.log("Success");
    } catch (error) {
        console.log("Error: Failed to create folder.");
    }
};

const folderPath7 = "new_project_folder";
createFolderSync7(folderPath7);




const events8 = require('events');

const logWelcome8 = () => {
    const eventEmitter8 = new events8.EventEmitter();

    eventEmitter8.on('start', () => {
        console.log("Welcome event triggered!");
    });

    eventEmitter8.emit('start');
};

logWelcome8();




const events9 = require('events');

const loginUser9 = (username) => {
    const eventEmitter9 = new events9.EventEmitter();

    eventEmitter9.on('login', (user) => {
        console.log(`User logged in: ${user}`);
    });

    eventEmitter9.emit('login', username);
};

loginUser9("Nawaf");



const fs10 = require('fs');

const readFileSync10 = (filePath) => {
    const fileContent10 = "This is a note.";
    const outputPath10 = filePath;

    try {
        fs10.writeFileSync(outputPath10, fileContent10, 'utf8');
        const data10 = fs10.readFileSync(outputPath10, 'utf8');
        console.log(`the file content => "${data10}"`);
    } catch (error) {
        console.log(`Error: ${error.message}`);
    } finally {
        try {
            fs10.unlinkSync(outputPath10);
        } catch (cleanupError) {
        }
    }
};

readFileSync10("./notes.txt");




const fs11 = require('fs');

const writeFileAsync11 = (filePath11, content11) => {
    fs11.writeFile(filePath11, content11, 'utf8', (err11) => {
        if (err11) {
            console.log(`Error writing file: ${err11.message}`);
        } else {
            console.log(`Async save: "${content11}"`);
            fs11.unlink(filePath11, (unlinkErr11) => {
                if (unlinkErr11 && unlinkErr11.code !== 'ENOENT') {
                }
            });
        }
    });
};

writeFileAsync11("./async.txt", "Async save");





const fs12 = require('fs');

const checkDirExists12 = (dirPath12) => {
    try {
        fs12.mkdirSync(dirPath12, { recursive: true });
    } catch (error12) {
    }

    const exists12 = fs12.existsSync(dirPath12);
    
    console.log(exists12);

    try {
        fs12.rmSync(dirPath12, { recursive: true, force: true });
    } catch (error12) {
    }

    return exists12;
};

checkDirExists12("./temp_directory_12");




const os13 = require('os');

const getOSInfo13 = () => {
    const platform13 = os13.platform();
    const arch13 = os13.arch();
    const result13 = { Platform: platform13, Arch: arch13 };
    
    console.log(result13);
    
    return result13;
};

getOSInfo13();