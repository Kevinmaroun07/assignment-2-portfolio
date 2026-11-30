# StudySpot

StudySpot is a site for finding places to study on campus. I used ExpressJS, EJS, Bootstrap and MongoDB Atlas. People can look through the list, add a place, edit its details or delete it after confirming.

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
