const express = require('express');
const router = express.Router();

//POST /api/data
router.post('/data', async (req, res) => {
  try {

    const correctAnswer1 = process.env.Q1;
    const userAnswer1 = req.body.answer;


    if(!correctAnswer1){
      return res.status(500).json({message: "Oikea vastaus puuttuu"});
    }

    if(!userAnswer1){
      return res.status(500).json({message: "Vastaus puuttuu."})
    }
    
    // remove spaces + all to lower case
    const userAnswer = userAnswer1.replace(/\s+/g, '').toLowerCase();
    const correctAnswer = correctAnswer1.replace(/\s+/g, '').toLowerCase();

    if(userAnswer === correctAnswer){
      return res.json({
        correct: true,
        message: "Oikea vastaus!"
      })

    }
    res.json({ 
      correct: false,
      message: "Väärä vastaus, yritä uudelleen." 
    });

  } catch (error) {
    res.status(500).json({ message: 'Tiedon haku epäonnistui' });
  }
});


router.post('/data2', async (req, res) => {
    try {
        const correctCount = Number(process.env.Q2);
        const correctUnique = Number(process.env.Q3);

        const userCount = Number(req.body.count);
        const userUnique = Number(req.body.unique);

        if (
            process.env.Q2 === undefined ||
            process.env.Q3 === undefined ||
            !Number.isFinite(correctCount) ||
            !Number.isFinite(correctUnique)
        ) {
            return res.status(500).json({
                message: 'Oikeat vastaukset puuttuvat palvelimelta.'
            });
        }

        if (
            !Number.isFinite(userCount) ||
            !Number.isFinite(userUnique)
        ) {
            return res.status(400).json({
                message: 'Virheelliset vastaukset.'
            });
        }

        const correct = userCount === correctCount &&
            userUnique === correctUnique;

        if (correct) {
            return res.json({
                correct: true,
                message: 'Oikea vastaus!'
            });
        }

        return res.json({
            correct: false,
            message: 'Väärä vastaus, yritä uudelleen.'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Vastauksen tarkistaminen epäonnistui.'
        });
    }
});



router.post('/data3', async (req, res) => {
    try {
        const correctAnswer1 = Number(process.env.Q4);
        const correctAnswer2 = Number(process.env.Q5);
        const correctAnswer3 = Number(process.env.Q6);
        const info = String(process.env.info);
        const { answer1, answer2, answer3 } = req.body;

        // Tarkistetaan, että palvelimen vastaukset ovat kunnossa
        if (
            process.env.Q4 === undefined ||
            process.env.Q5 === undefined ||
            process.env.Q6 === undefined ||
            ![correctAnswer1, correctAnswer2, correctAnswer3].every(Number.isFinite)
        ) {
            return res.status(500).json({
                message: 'Oikeat vastaukset puuttuvat palvelimelta.'
            });
        }

        // Tarkistetaan, että käyttäjä on antanut kaikki vastaukset
        if (
            answer1 === undefined || answer1 === '' ||
            answer2 === undefined || answer2 === '' ||
            answer3 === undefined || answer3 === ''
        ) {
            return res.status(400).json({
                message: 'Täytä kaikki vastauskentät.'
            });
        }

        const userAnswer1 = Number(answer1);
        const userAnswer2 = Number(answer2);
        const userAnswer3 = Number(answer3);

        if (
            ![userAnswer1, userAnswer2, userAnswer3].every(Number.isFinite)
        ) {
            return res.status(400).json({
                message: 'Anna kelvolliset numerot.'
            });
        }

        const correct =
            userAnswer1 === correctAnswer1 &&
            userAnswer2 === correctAnswer2 &&
            userAnswer3 === correctAnswer3;

        if (correct) {
            return res.json({
                correct: true,
                message: 'Oikeat vastaukset!',
                info: info
            });
        }

        return res.json({
            correct: false,
            message: 'Väärä vastaus, yritä uudelleen.'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Vastausten tarkistaminen epäonnistui.'
        });
    }
});

module.exports = router;
