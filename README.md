# StudySpot

StudySpot is a campus study-space directory built with ExpressJS, EJS, Bootstrap and MongoDB Atlas. Users can view the list, add a place, edit its details and delete it after confirming.

Live site: https://studyspot-kevin-a3.onrender.com/

## Setup

Use Node.js 24 and npm. Copy `.env.example` to `.env` and enter the private Atlas URI for the StudySpot database. The collection is called spaces. Keep the completed .env out of GitHub; .gitignore excludes it and node_modules.

```text
npm install
npm start
```

The local address is http://localhost:3000. The server starts after MongoDB connects. The host uses the MONGODB_URI, NODE_ENV and PORT environment settings.

## Sample records

`npm run seed` adds six made-up places. It leaves existing records alone. The names, locations and hours are demonstration data.

## Main files

- server.js starts the server.
- config/app.js sets up Express, EJS, public files and routers.
- config/db.js and config/mongoose.js handle the private database connection.
- models/space.js sets the record fields and validation rules.
- routes/index.js loads the home page; routes/spaces.js handles the public list and CRUD.
- views contains the EJS pages and shared header/footer.
- public contains the basic CSS and form-error JavaScript.
- docs/StudySpot_Project_Plan.docx contains the idea, objectives, workflow and wireframes.

The list supports text, category and noise-level filters. Add and edit use the same form. A GET request opens the delete confirmation, and a POST request performs deletion. /health reports the database connection state.

## Sources and assistance

The structure and server follow WebProject.zip and CRUD Part-1.zip/WebProject. The routes extend the class book router's async, try/catch, find() and res.render() pattern. The model and database setup follow MongoDB.pptx, MongoDB_Atlas_Setup_Tutorial_2A.pptx and MongoDB Cloud Deployment.pdf. Bootstrap comes from the class starter. Other course references are MEAN Stack Development.pptx and AWS_Deployment_ExpressJS_Application_Elastic_Beanstalk_Demo.pdf.

ChatGPT assisted with the initial code, design, plan and documentation. The wording includes student revisions.
