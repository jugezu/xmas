const express = require('express');
const router = express.Router();

// Tämä vastaa osoitteeseen /api/data (koska '/api' määritellään server.js:ssä)
router.get('/data', async (req, res) => {
  try {
    const sercerKey1 = process.env.Q1;

    // Tee varsinainen API-kutsu täällä:
    
    const response = await fetch(`https://esimerkki-api.com{salainenAvain}`);
    const data = await response.json();
    
    
    

    res.json({ 
      viesti: "Tämä tuli siististi omasta routes/api.js -tiedostosta!", 
      avainLoytyi: Boolean(sercerKey1) 
    });

    return res.json(data);

  } catch (error) {
    res.status(500).json({ virhe: 'Tiedon haku epäonnistui' });
  }
});

// Voit lisätä tänne helposti myös muita reittejä, esim. router.get('/saa', ...)

module.exports = router;
