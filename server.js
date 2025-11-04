import express from 'express';
import db from './db.js';
import Person from './models/Person.js';
import menuItem from './models/MenuItem.js';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());


import personRoutes from "./routes/personRoutes.js";

app.use('/person',personRoutes);


import menuRoutes from './routes/menuRoutes.js';

app.use('/menu',menuRoutes);

// Root GET
app.get('/', (req, res) => {
  res.send('Hello World');
});

app.listen(3000, () => {
  console.log('Listening on port 3000');
});
