
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const express = require('express');
const uuid = require('uuid');
const app = express();
const DB = require('./database.js');
const { peerProxy, broadcast } = require('./peerProxy.js');


const authCookieName = 'token';
const TUTOR_EMAIL = 'bensfakeemail@outlook.com';

let users = [];
let bookings = [];
let tutors = [{ id: 1, name: 'Ben', score: 1390, test: 'SAT', image: '/suitimage.jpg', days: [{ id: 1, day: 'Wed', date: 28, title: 'Wednesday, October 28', times: ['9:00 AM', '1:00 PM', '2:00 PM', '6:00 PM'] }] },
{ id: 2, name: 'Matt', score: 34, test: 'ACT', image: '/suitimage.jpg', days: [{ id: 2, day: 'Thu', date: 29, title: 'Thursday, October 29', times: ['9:00 AM', '10:00 AM', '1:00 PM', '4:00 PM'] }] }

];

const port = process.argv.length > 2 ? process.argv[2] : 4000;

app.use(express.json());
app.use(cookieParser());
app.use(express.static('public'));

var apiRouter = express.Router();
app.use(`/api`, apiRouter);

const verifyAuth = async (req, res, next) => {
  const user = await findUser('token', req.cookies[authCookieName]);
  if (user) {
    next();
  } else {
    res.status(401).send({ msg: 'Unauthorized' });
  }
};

apiRouter.post('/auth/login', async (req, res) => {
  const user = await findUser('email', req.body.email);
  if (user) {
    if (await bcrypt.compare(req.body.password, user.password)) {
      user.token = uuid.v4();
      await DB.updateUser(user);
      setAuthCookie(res, user.token);
      res.send({ email: user.email, firstName: user.firstName, isTutor: user.tutorId !== null });
      return;
    }
  }
  res.status(401).send({ msg: 'Unauthorized' });
});

apiRouter.post('/auth/signup', async (req, res) => {
  if (await findUser('email', req.body.email)) {
    res.status(409).send({ msg: 'Existing user' });
  } else {
    const user = await createUser(req.body.email, req.body.password, req.body.firstName, req.body.lastName);

    setAuthCookie(res, user.token);
    res.send({ email: user.email, firstName: user.firstName, isTutor: user.tutorId !== null });

  }
});

apiRouter.post('/auth/logout', async (req, res) => {
  const user = await findUser('token', req.cookies[authCookieName]);
  if (user) {
    await DB.updateUserRemoveAuth(user);
  }
  res.clearCookie(authCookieName);
  res.status(204).end();
});

apiRouter.get('/tutors', async (req, res) => {
  const tutors = await DB.getTutors();
  res.send(tutors);
});

apiRouter.get('/tutors/:tutorId/days', async (req, res) => {
  const tutor = await DB.getTutor(req.params.tutorId);
  if (!tutor) {
    res.status(404).send({ msg: 'Tutor not found' });
    return;
  }
  const days = tutor.days;
  res.send(days);
});

apiRouter.put('/availability', verifyAuth, async (req, res) => {
  const user = await findUser('token', req.cookies[authCookieName]);
  if (!user.tutorId) {
    res.status(403).send({ msg: 'Only tutors can set availability' });
    return;
  }
  await DB.updateTutorDays(user.tutorId, req.body.days);
  res.send(req.body.days);
});

apiRouter.post('/booking', async (req, res) => {
  const { tutorId, dayId, time, contactInfo } = req.body;

  const tutor = await DB.getTutor(tutorId);
  if (!tutor) {
    res.status(404).send({ msg: 'Tutor not found' });
    return;
  }

  const day = tutor.days.find((d) => d.id === dayId);
  if (!day) {
    res.status(404).send({ msg: 'Day not found' });
    return;
  }

  if (!day.times.includes(time)) {
    res.status(409).send({ msg: 'That time was just booked' });
    return;
  }
  day.times = day.times.filter((t) => t !== time);
  await DB.updateTutorDays(tutorId, tutor.days);

  const booking = { tutorId, dayId, time, contactInfo };
  const data = { tutorId, dayId, time };
  await DB.addBooking(booking);
  
  broadcast({ type: 'booking', data: data });


  res.send(booking);
});

apiRouter.get('/bookings', verifyAuth, async (req, res) => {
  const user = await findUser('token', req.cookies[authCookieName]);
  if (!user.tutorId) {
    res.status(403).send({ msg: 'Only tutors can see bookings' });
    return;
  }
  const bookings = await DB.getBookings(user.tutorId);
  res.send(bookings);
});

app.use(function (err, req, res, next) {
  res.status(500).send({ type: err.name, message: err.message });
});

app.use((_req, res) => {
  res.sendFile('index.html', { root: 'public' });
});

const httpService = app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

peerProxy(httpService);



async function createUser(email, password, firstName, lastName) {
  const passwordHash = await bcrypt.hash(password, 10);

  const user = {
    email: email,
    password: passwordHash,
    firstName: firstName,
    lastName: lastName,
    tutorId: email === TUTOR_EMAIL ? 1 : null,

    token: uuid.v4(),
  };
  await DB.addUser(user);

  return user;
}

async function findUser(field, value) {
  if (!value) return null;

  if (field === 'token') {
    return DB.getUserByToken(value);
  }
  return DB.getUser(value);
}

function setAuthCookie(res, authToken) {
  res.cookie(authCookieName, authToken, {
    maxAge: 1000 * 60 * 60 * 24 * 365,
    secure: true,
    httpOnly: true,
    sameSite: 'strict',
  });
}

