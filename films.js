const path = require('path');
const fs = require('fs');

// create async function to utilize await
async function getGhibli() {

    const url = 'https://ghibliapi.vercel.app/films';

    // try/catch block to handle error and prevent crashes
    try {
        const response = await fetch(url);

        // incase response is not okay
        if (!response.ok) {
            throw new Error(`Sorry! Not allowed...: ${response.status}`);
        }
        // await for response and JSON parse it
        const filmData = await response.json();
        console.log(filmData);

        // extrat from filmData an array data consisting only of the following: id, title, description, and rt_score
        const extractedFilmData = filmData.map(film => ({
            
            id: film.id,
            title: film.title,
            description: film.description,
            rt_score: film.rt_score
        }));

        // convert array into JSON-formatted string using JSON.stringify
        const extractedFilmDataString = JSON.stringify(extractedFilmData, null, 2);

        // establish filePath to favorite-films.json
        const filePath = path.join(__dirname, 'favorite-films.json');

        // write extractedFilmData array to file in root of project called favorite-films.json
        const ghibliString = fs.writeFileSync(filePath, extractedFilmDataString);

        // // show extractedFilmData to console
        //console.log(extractedFilmData);
    
    } catch(error) {
        console.error('Sorry, I tried fetching but failed...', error);
    }
}

// call async funtion
getGhibli();