require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * The private app access token is read from the .env file (never commit it).
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;

// Custom object: Trails
const OBJECT_TYPE_ID = '2-273571836';
const OBJECTS_URL = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE_ID}`;

// Internal names of the Trails properties (change these if yours differ)
const PROPERTIES = ['name', 'distance', 'difficulty'];

const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// ROUTE 1 - Homepage: get all Trails records and render them in a table.
app.get('/', async (req, res) => {
    try {
        const resp = await axios.get(OBJECTS_URL, {
            headers,
            params: { properties: PROPERTIES.join(',') }
        });
        const data = resp.data.results;
        res.render('homepage', { title: 'Trails | Integrating With HubSpot I Practicum', data });
    } catch (error) {
        console.error(error.response ? error.response.data : error);
        res.status(500).send('Unable to load trails. Check the server logs.');
    }
});

// ROUTE 2 - Render the form used to create a new Trails record.
app.get('/update-cobj', (req, res) => {
    res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

// ROUTE 3 - Create a new Trails record from the form data, then redirect home.
app.post('/update-cobj', async (req, res) => {
    const newTrail = {
        properties: {
            name: req.body.name,
            distance: req.body.distance,
            difficulty: req.body.difficulty
        }
    };

    try {
        await axios.post(OBJECTS_URL, newTrail, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error.response ? error.response.data : error);
        res.status(500).send('Unable to create the trail. Check the server logs.');
    }
});

// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));
