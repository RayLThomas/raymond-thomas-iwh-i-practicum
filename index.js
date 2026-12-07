require('dotenv').config();

const express = require('express');
const axios = require('axios');
const app = express();

// Express configuration
app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// HubSpot API configuration
const PRIVATE_APP_ACCESS = process.env.HUBSPOT_ACCESS_TOKEN;
const OBJECT_TYPE = process.env.HUBSPOT_OBJECT_TYPE;

const endpoint = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}`;

const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// ROUTE 1 - Retrieve and display livestock records
app.get('/', async (req, res) => {
    try {
        const response = await axios.get(endpoint, {
            headers,
            params: {
                properties: 'name,species,breed'
            }
        });

        res.render('homepage', {
            title: 'Livestock Registry',
            data: response.data.results
        });

    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).send('Failed to retrieve livestock records.');
    }
});

// ROUTE 2 - Display the livestock creation form
app.get('/update-cobj', (req, res) => {
    res.render('updates', {
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
    });
});

// ROUTE 3 - Create a livestock record in HubSpot
app.post('/update-cobj', async (req, res) => {
    const payload = {
        properties: {
            name: req.body.name,
            species: req.body.species,
            breed: req.body.breed
        }
    };

    try {
        await axios.post(endpoint, payload, { headers });

        res.redirect('/');

    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).send('Failed to create livestock record.');
    }
});

// Start the local server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
});