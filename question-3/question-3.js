// Arkadii Akopian 101513972
// Question 3

const fs = require('fs');
const path = require('path');

let logPath = path.join(__dirname, 'Logs');


console.log("my dir name -" + __dirname);
addLogs(logPath);
removeLogs(logPath)

function removeLogs(dirPath) {
    if (checkDirExists(dirPath)) { // dir exists and is directory
        fs.readdir(dirPath, (err, files) => {
            if (err) {
                console.error(err);
                return;
            }
            let deleted = 0
            for (let i = 0; i < files.length; i++) {
                console.log("delete file - " + files[i]);
                fs.rm(path.join(dirPath, files[i]), (err) => {
                    if (err) {
                        console.error(err);
                    }
                    deleted++;
                    if (deleted === files.length - 1) {
                        fs.rmdir(dirPath, (err) => {
                            if (err) {
                                console.error(err);
                            }
                        })
                    }
                })

            }

        })

    }
}

function addLogs(dirPath) {
    if (checkDirExists(dirPath)) {
        for (let i = 0; i < 10; i++) {
            // define filename and content
            let fileName = "log_" + i + ".txt";
            let filePath = path.join(dirPath, fileName);
            let content = "New log file created at " + new Date(Date.now());
            if (createLogFile(filePath, fileName, content)) {
                console.log(fileName);
            }
        }
    } else {
        // create dir
        fs.mkdirSync(dirPath);

        // dir created
        for (let i = 0; i < 10; i++) {
            // define filename and content
            let fileName = "log_" + i + ".txt";
            let filePath = path.join(dirPath, fileName);
            let content = "New log file created at " + new Date(Date.now());
            if (createLogFile(filePath, fileName, content)) {
                console.log(fileName);
            }
        }
    }
}


function createLogFile(filePath, fileName, content) {
    try {
        if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, content);
            return true;
        }
    } catch (err) {
        console.error(err);
    }
    return false;
}

function checkDirExists(dirPath) {
    if (fs.existsSync(dirPath)) {
        if (fs.statSync(dirPath).isDirectory()) {
            return true;
        }
    }
    return false;
}

