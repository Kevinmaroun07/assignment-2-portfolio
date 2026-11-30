# StudySpot

StudySpot is a directory of places to study on campus, built with ExpressJS, EJS and MongoDB Atlas. People can search the list, open a space, add a place, edit its details and delete it after confirming.

## Features

- A home page with the three newest spaces.
- A public list loaded from MongoDB, with text, category and noise-level filters.
- Add, read, edit and delete operations through the website.
- A confirmation page before deleting a record.
- Shared header and footer files and responsive Bootstrap styling.
- Form validation and a private database connection configured with environment variables.

## Requirements

- Node.js 24 and npm.
- A MongoDB Atlas database and a database user with access to it.

## Configuration

Copy `.env.example` to `.env` and set `MONGODB_URI` to the private Atlas connection string for the **StudySpot** database. Records are stored in the **spaces** collection. Keep the completed `.env` private; `.gitignore` excludes it and node_modules.

| Variable | Purpose |
| --- | --- |
| MONGODB_URI | Private Atlas connection string for StudySpot |
| PORT | Server port; defaults to 3000 locally and reads the host value online |
| NODE_ENV | development locally, production on the host |

The deployed service receives the private values through its environment settings. Credentials are not hardcoded in app.js or any other source file.

## Run locally

```text
npm install
npm start
```

The local address is http://localhost:3000 while the server is running. Startup waits for MongoDB to connect.

## Optional sample records

```text
npm run seed
```

This adds six made-up spaces without deleting or replacing existing records. The names, locations and hours are demonstration data, not verified campus information.

## Routes

| Method and path | Purpose |
| --- | --- |
| GET / | Home page |
| GET /spaces | Public list and filters |
| GET /spaces/new | Add form |
| POST /spaces | Save a new space |
| GET /spaces/:id | Space details |
| GET /spaces/:id/edit | Edit form |
| POST /spaces/:id/edit | Save valid changes |
| GET /spaces/:id/delete | Delete confirmation |
| POST /spaces/:id/delete | Delete the confirmed record |
| GET /health | Database connection status |

## Project files

| File or folder | Purpose |
| --- | --- |
| server.js | Starts the HTTP server after the database connects |
| config/app.js | Express, EJS, middleware, assets and router setup |
| config/db.js | Reads the private database URI |
| config/mongoose.js | Opens the Mongoose connection |
| models/space.js | Space fields and validation rules |
| routes | Home page and CRUD request handlers |
| lib/forms.js | Expected form fields and validation messages |
| views | EJS pages and reusable partials |
| public | Custom CSS, JavaScript and favicon |
| data/sample-spaces.json | Optional fictional spaces |
| scripts/seed.js | Adds missing sample records |
| docs/StudySpot_Project_Plan.docx | Project idea, objectives, workflow and wireframes |

## Sources and assistance

The server and project structure follow the supplied WebProject.zip and CRUD Part-1.zip/WebProject examples. The study-space router extends the class book router's async, try/catch, find() and res.render() pattern to the four CRUD operations. The model, save() operations and separate database configuration follow MongoDB.pptx. dotenv loads the required environment variables. Bootstrap, Font Awesome and the starter packages follow the supplied package.json.

Other course references are MEAN Stack Development.pptx, MongoDB_Atlas_Setup_Tutorial_2A.pptx, MongoDB Cloud Deployment.pdf and AWS_Deployment_ExpressJS_Application_Elastic_Beanstalk_Demo.pdf.

ChatGPT assisted with the initial code, design, project plan and documentation. The final wording includes student revisions.
