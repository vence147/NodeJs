const path = require('path');
const fs = require('fs');

// create array with 5 chirp objects
// username, message, timeStamp
const chirps = [
    {
        username: 'Sonny',
        message: 'Hello Sonny!'        
    },
    {
        username: 'Vence',
        message: 'Yo Vence'
    },
    { 
        username: 'Hans',
        message: 'Greetings Hans'
    },
    {
        username: 'David',
        message: 'Bonjour David'
    },
    {
        username: 'Ice',
        message: 'uwu icespitter'
    }
];

// convert array into JSON-formatted string
const jsonString = JSON.stringify(chirps, null, 2);

// console.log(__dirname);
// console.log('testing');

// write the array to file in the root of the project called chirps.json
const filepath = path.join(__dirname, 'chirps.json');
console.log(filepath);

fs.writeFileSync(filepath, jsonString);

// add code to server.js that reads file and outputs chirps to console
// read the file asynchronously
fs.readFile(filepath, 'utf8', (err, data) => {
    if (err) {
        // handle the error
        console.error('Sorry! An Error occured!: ', err);
        return;
    }
    try {
        // parse JSON string into JS array
        const chirps = JSON.parse(data);

        // output chirps to console
        console.log('Here are the chirps: ', chirps);
    } catch (parseError) {
        // handle potential parse error
        console.error('Error while parsing: ', parseError);
    }
});
