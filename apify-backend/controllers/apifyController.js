const axios = require('axios');

// 🔹 Fetch all actors from Apify
const getActors = async (req, res) => {
  const { apiKey } = req.body;

  if (!apiKey || !apiKey.startsWith('apify_api_')) {
    return res.status(400).json({ message: 'Invalid or missing API key' });
  }

  try {
    const response = await axios.get('https://api.apify.com/v2/acts', {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    res.status(200).json(response.data);
  } catch (error) {
    console.error('Error fetching actors:', error?.response?.data || error.message);
    res.status(500).json({
      message: 'Failed to fetch actors',
      error: error?.response?.data || error.message,
    });
  }
};

// 🔹 Fetch schema for selected actor
const getActorInputSchema = async (req, res) => {
  const { apiKey, actorId } = req.body;

  if (!apiKey || !actorId) {
    return res.status(400).json({ message: 'Missing API key or actor ID' });
  }

  try {
    const response = await axios.get(
      `https://api.apify.com/v2/acts/${actorId}/input-schema`,
      {
        headers: { Authorization: `Bearer ${apiKey}` },
      }
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error('Schema Fetch Error:', error?.response?.data || error.message);
    res.status(500).json({
      message: 'Failed to fetch input schema',
      error: error?.response?.data || error.message,
    });
  }
};

// 🔹 Run selected actor and return output
const runActor = async (req, res) => {
  const { apiKey, actorId, input } = req.body;

  if (!apiKey || !actorId) {
    return res.status(400).json({ message: 'Missing API key or actor ID' });
  }

  try {
    // Run the actor with optional input
    const runResponse = await axios.post(
      `https://api.apify.com/v2/acts/${actorId}/runs?wait=1`,
      input || {},
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const datasetId = runResponse.data?.defaultDatasetId;

    if (!datasetId) {
      return res.status(400).json({ message: 'Actor ran but no dataset found.' });
    }

    // Optional wait: let dataset populate
    await new Promise((resolve) => setTimeout(resolve, 3000));

    const dataResponse = await axios.get(
      `https://api.apify.com/v2/datasets/${datasetId}/items?clean=true`,
      {
        headers: { Authorization: `Bearer ${apiKey}` },
      }
    );

    res.status(200).json(dataResponse.data);
  } catch (error) {
    console.error('Actor Run Error:', error?.response?.data || error.message);
    res.status(500).json({
      message: 'Failed to run actor',
      error: error?.response?.data || error.message,
    });
  }
};

module.exports = {
  getActors,
  getActorInputSchema,
  runActor,
};
