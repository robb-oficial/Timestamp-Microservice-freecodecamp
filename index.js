// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();
const unixTime = require('unix-timestamp');

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 }));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({ greeting: 'hello API' });
});

app.get('/api', (req, res) => {
  let utc = new Date().toUTCString();
  let unix = unixTime.fromDate(new Date()) * 1000;
  return res.status(200).json({ unix, utc });
});

app.get('/api/:date', (req, res) => {
  const date = req.params.date;
  let unix;
  let utc;
  const regex = /([0-9][0-9][0-9][0-9]-[0-9][0-9]?-[0-9][0-9]?)|([0-9][0-9]?-[0-9][0-9]?-[0-9][0-9][0-9][0-9])/;
  if (regex.test(date) || Date.parse(date)) {
    utc = new Date(date).toUTCString();
    unix = unixTime.fromDate(new Date(date)) * 1000;
  } else {
    unix = Number(date);
    utc = unixTime.toDate(Number(date) / 1000).toUTCString();
  }
  
  if (!unix || !utc) {
    return res.status(400).json({ "error": "Invalid Date" });
  }
  return res.status(200).json({ unix, utc });
});

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
