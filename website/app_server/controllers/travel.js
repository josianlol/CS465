const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

const travel = async (req, res) => {
  await fetch(tripsEndpoint, options)
    .then(res => res.json())
    .then(json => {
      if (!Array.isArray(json)) {
        res.render('travel', {
          title: 'Travlr Getaways',
          trips: [],
          message: 'API lookup returned invalid data.'
        });
      } else if (json.length === 0) {
        res.render('travel', {
          title: 'Travlr Getaways',
          trips: [],
          message: 'No trips are currently available.'
        });
      } else {
        res.render('travel', {
          title: 'Travlr Getaways',
          trips: json
        });
      }
    })
    .catch(err => {
      res.status(500).send(err.message);
    });
};

module.exports = {
  travel
};