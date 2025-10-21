const path = require('path');
const fs = require('fs');
const https = require('https');

async function downloadBanner() {
    // fetch data from url
    const url = 'https://ghibliapi.vercel.app/films';

    // directory to store banner images
    const downloads = path.resolve(__dirname, 'downloads');
    console.log(downloads);

    try { // fetch walk to the door

        // create movie_banners directory if it does not exist
        if (!fs.existsSync(downloads)) {
            fs.mkdirSync(downloads);
        }

        const response = await fetch(url); 

        // check for the response at the door
        if (!response.ok) { // if response declined,
            // handle the error
            throw new error(`Sorry, response declined... ${response.status}`);
            return;
        } // response accepted,
        // await convertion of raw data to json
        const ghibliFilmsJson = await response.json();

        // loop over ghibliFilmsJson using for/of loop to access film objects themselves
        for (const film of ghibliFilmsJson) {
            // download movie_banner image
            const imageUrl = film.movie_banner;
            const filmTitle = film.title.replace(/ /g, '_');
            // use path.extname 
            const fileExt = path.extname(imageUrl);
            // construct filename using timestamp and extname
            const fileName = `downloaded-image-${Date.now()}${fileExt}`;
            const filePath = path.resolve(downloads, fileName);
            console.log(imageUrl);
            console.log(filmTitle);
            console.log(fileName); 
            console.log(filePath);    

            // use https module to download banner image
            https.get(imageUrl, (imageResponse) => {
                const fileStream = fs.createWriteStream(filePath);
                imageResponse.pipe(fileStream);

                fileStream.on('finish', () => {
                    fileStream.close();
                    console.log(`Downloaded: ${fileName}`);
                })
            }).on('error', (err) => { // incase download fails
                fs.unlink(filePath, () => {}); // delete the file
                console.error(`Error downloading for ${film.title}:`, err);
            })
        }

    } catch (error) {   // incase fetch walk to the door fails

        console.error('Sorry, fetch failed: ', error);

    }

}

downloadBanner();