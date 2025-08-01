const express = require('express');
const router = express.Router();
const {
  getActors,
  getActorInputSchema,
  runActor,
} = require('../controllers/apifyController');

router.post('/actors', getActors);
router.post('/actor-input-schema', getActorInputSchema);
router.post('/run-actor', runActor);

module.exports = router;
