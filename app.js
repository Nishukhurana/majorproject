if(process.env.NODE_ENV != "production"){
require('dotenv').config();
}

//console.log(process.env.SECRET);
const MongoStore = require("connect-mongo").default;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/expressError.js");
const session = require("express-session");
const flash = require("connect-flash");   // ✅ FIXED
const passport = require("passport");
const LocalStrategy = require("passport-local");
const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const User = require ("./models/user.js");
const userRouter = require("./routes/user.js");
//const MONGO_URL = "mongodb://127.0.0.1:27017/test";
const dbUrl = process.env.ATLASDB_URL ;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
/* ================= DB CONNECTION ================= */
mongoose.connect(dbUrl)
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.log(err));

/* ================= APP CONFIG ================= */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);


app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));

/* ================= SESSION ================= */

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto : {
    secret : process.env.SECRET ,
  } ,
  touchAfter : 24 * 3600 ,
}); 

store.on ("error", ()=>{
  console.log ("ERROR IN MONGO SESSION STORE" , err);
});
const sessionOptions = {
  store : store ,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};


app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
/* ================= FLASH LOCALS ================= */

app.use((req, res, next) => {
  res.locals.success = req.flash("success");  // ✅ FIXED
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();

});
app.use("/", userRouter);
/* app.get("/demouser" , async(req , res)=>{
  let fakeUser = new User ({
    email : "student@gmail.com" ,
    username : "delta-student"
  });
  
 let registerUser = await User.register(fakeUser , "helloworld");
 res.send(registerUser);
}); */

/* ================= ROUTES ================= */



app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);

/* ================= 404 ================= */
app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

/* ================= ERROR HANDLER ================= */
app.use((err, req, res, next) => {
  console.log(err); 
  let { statusCode = 500, message = "Something went wrong!" } = err;
  res.status(statusCode).render("error.ejs", { message });
});

/* ================= SERVER ================= */
app.listen(8000, () => {
  console.log("Server is listening on port 8000");
});