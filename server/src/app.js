global.__root = __dirname + "/";

const express = require('express');
const path = require("path");
const http = require("http");
const session = require('express-session')
const passport = require('passport');
const refresh = require('passport-oauth2-refresh');
const OAuthStrategy = require("passport-oauth2").Strategy;
require("dotenv").config();

const fn = require("./helpers/functions");
const authRouter = require("./modules/auth/auth.route")
const {decodeUser} = require("./helpers/auth-service")
const app = express();
const port = 3000;

// Disable the X-Powered-By headers.
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(session({
  name: "cookieName",
  key: "cookieName.sid",
  secret: "secretkey",
  // redis store,
  resave: true,
  saveUninitialized: true,
  cookie: {
    secure: true,
    httpOnly: true,
    maxAge: 60 * 60 * 1000,
    // sameSite,
  }
}))
// passport init
const strategy = new OAuthStrategy(
  {
    authorizationURL: "url",
    tokenURL: "url",
    clientID: "id",
    clientSecret: "id",
    scope: "scopes",
    callbackURL: "url"
  },
  async (accessToken, refreshToken, profile, done)=>{
    done(null, await decodeUser(accessToken, refreshToken, profile))
  }
)

passport.use("oauth2",strategy)
refresh.use("oauth2",strategy)

passport.serializeUser((user, done)=>{
  done(null, user)
})

passport.deserializeUser((user, done)=>{
  done(null, user)
})

app.use(passport.initialize({}));
app.use(passport.session({}));


// Router middleware
app.use("/api/v1",authRouter)

app.get('/api', (req, res) => {
  res.send('Hello World!');
});

//region Serve client build
if (process.env.SERVE_FILE !== "N") {
  const CLIENT_BUILD_DIR = fn.isNodeEnvLocal()
    ? "../../client/build"
    : "../../client/public";
  app.get("/", async (req, res) => {
    //__dirname retn: D:\Ecommerce-react\Niya v2\client\public\index.html
    res.sendFile(path.join(__dirname, CLIENT_BUILD_DIR, "index.html"));
  });

  app.use(express.static(path.join(__dirname, CLIENT_BUILD_DIR)));

  app.get("/*", async (req, res) => {
    res.sendFile(path.join(__dirname, CLIENT_BUILD_DIR, "index.html"));
  });
}
//endregion

let server;
server = http.createServer(app);

server.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});