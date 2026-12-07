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
// GET /


// ROUTE 2 - Display the livestock creation form
// GET /update-cobj


// ROUTE 3 - Create a livestock record in HubSpot
// POST /update-cobj


// Start the local server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
});