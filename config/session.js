const session = require("express-session");
const MongoStore = require("connect-mongo");
require("dotenv").config();

module.exports = session({
  secret: process.env.SESSION_SECRET || "secret",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    ttl: 24 * 60 * 60 // 1 day
  }),
  cookie: { secure: false } // đổi thành true nếu chạy HTTPS
});
