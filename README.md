# StudySpot

StudySpot is a site for finding places to study on campus. It uses ExpressJS, EJS, Bootstrap and MongoDB Atlas. Anyone can view and search spaces. Google or GitHub sign-in is required to add, edit or delete a space.

Live site: https://studyspot-kevin-a3.onrender.com/

## Setup

Use Node.js 24 and npm. Copy `.env.example` to `.env` and paste in the private Atlas connection string for the StudySpot database. The collection is called spaces. The files on GitHub don't include the filled-in .env file or node_modules because they're in .gitignore.

```text
npm install
npm start
```

Open http://localhost:3000 when running the app on your computer. The server starts once MongoDB connects. MONGODB_URI is the private database connection string, NODE_ENV is the mode the app runs in, and PORT tells the server which port to use.

## Sample records

`npm run seed` adds six made-up places. It doesn't change records that are already saved. The names, locations and hours are only examples.

## Bonus: Google and GitHub sign-in

Register a Google OAuth web application and a GitHub OAuth application, then set these private environment variables in Render: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and a long random `SESSION_SECRET`. Keep the existing `MONGODB_URI`. Set `BASE_URL` to `https://studyspot-kevin-a3.onrender.com` and use these exact callback URLs:

- Google: `https://studyspot-kevin-a3.onrender.com/auth/google/callback`
- GitHub: `https://studyspot-kevin-a3.onrender.com/auth/github/callback`

For Google, enable the consent screen for the intended users. If its publishing status is Testing, add the accounts that will test the app as test users. Local testing uses `BASE_URL=http://localhost:3000` and separately registered localhost callbacks.

`config/auth.js` configures Passport, the two OAuth strategies and MongoDB-backed sessions. `routes/auth.js` handles sign-in, callbacks and sign-out. Provider access tokens are not stored. Login sessions expire after 24 hours. Production cookies use HTTPS, HttpOnly and SameSite=Lax. OAuth state checks protect sign-in, and CSRF tokens protect data-changing forms.

The server checks authentication on every add, edit and delete route, including direct POST requests. Hiding the buttons alone would not protect the data. Missing OAuth credentials disable that provider's button; they do not grant editing access. Registering working provider credentials and testing each login remains necessary before the bonus is complete.

## Main files

- server.js starts the server.
- config/app.js sets up Express, EJS, public files and routers.
- config/db.js and config/mongoose.js connect the app to the database.
- models/space.js sets the fields and checks what can be saved.
- routes/index.js loads the home page. routes/spaces.js loads the list and lets people add, view, edit and delete spaces.
- views has the EJS pages and the header and footer used on each page.
- public has the CSS and the JavaScript that makes the form errors easier to find.
- docs/StudySpot_Project_Plan.docx explains the idea, goals, features and how the app works. It also has the page sketches.

People can search the list and pick a category or noise level. Add and edit use the same form. A GET request opens the delete question. A POST request deletes the space after the user confirms. /health shows if the database is connected.

## Sources and assistance

The server and folder setup follow WebProject.zip and CRUD Part-1.zip/WebProject. The routes use the class book router's async, try/catch, find() and res.render() setup. I used the same setup for the add, edit and delete routes. The model and database setup follow MongoDB.pptx, MongoDB_Atlas_Setup_Tutorial_2A.pptx and MongoDB Cloud Deployment.pdf. Bootstrap comes from the class starter. Other class files used were MEAN Stack Development.pptx and AWS_Deployment_ExpressJS_Application_Elastic_Beanstalk_Demo.pdf.

ChatGPT helped with the first version of the code, design, plan and README. Some wording was changed by the student.

ChatGPT also implemented the bonus authentication extension. Authentication references: [Passport Google OAuth 2.0](https://www.passportjs.org/packages/passport-google-oauth20/), [Passport GitHub](https://www.passportjs.org/packages/passport-github2/), [express-session](https://github.com/expressjs/session), and [connect-mongo](https://github.com/jdesboeufs/connect-mongo).
