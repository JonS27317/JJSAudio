import express from 'express';
import dotenv from 'dotenv';
import * as utils from "./utils/utils.js";
import cors from "cors";
import * as db from "./utils/database.js";

dotenv.config();
// import * as db from './utils/database.js';
let data = ["Project 1", "Project 2", "Project 3"];
let projects = [];

const app = express();
app.use(cors());

const port = 4000;

app.set("view engine", "ejs")
app.use(express.json());
app.use(express.static('public'));

// app call when connected to database
// app.get('/', async (req, res, next) => {
//     await db.connect()
//         .then(async () => {
//             projects = await db.getAllProjects();
//             console.log(projects);
//             let featuredRand = Math.floor(Math.random() * projects.length);
//             res.render("index.ejs", { projectArray: projects, featuredProject: [featuredRand] });
//         })
//         .catch(next);
// });
// app call when using local information

app.get('/', async (req, res) => {
    await db.connect()
        .then(async () => {
            projects = await db.getAllProjects();
            //test if database is connecting
            //console.log(projects);
        })
    if (data.length === 0) {
        return res.sender("index.js", { projectArray: [], featuredProject: [] });
    }

    let featuredRand = Math.floor(Math.random() * data.length);

    res.render("index.ejs", {
        projectArray: projects,
        featuredProject: [featuredRand]
    });
});

// app.get("project/:id", (req, res) => {
//     let id = req.params.id;
//     if (id > projects.length) {
//         throw new Error("No project with that ID");
//     }
//     res.render("project.ejs", { project: projects[id - 1], wich: id });
// });

// app.get('/projects', async (req, res) => {
//     res.render("projects.ejs", { projectArray: projects });
// });


app.get('/projects', (req, res) => {
    res.render("projects.ejs", { projectArray: projects });
})

app.get('/contact', (req, res) => {
    res.render("contact.ejs");
});

app.get('/about', (req, res) => {
    res.render("about.ejs");
});

app.get('/4gradient_feature', (req, res) => {
    res.render("4gradient_feature.ejs");
});

app.get('/jacobs_ladder_feature', (req, res) => {
    res.render("jacobs_ladder_feature.ejs");
});

app.get('/autumleaves_feature', (req, res) => {
    res.render("autumleaves_feature.ejs");
});

app.get('/spatterpaint_feature', (req, res) => {
    res.render("spatterpaint_feature.ejs");
});

app.get('/minesweeper_feature', (req, res) => {
    res.render("minesweeper_feature.ejs");
});
app.get('/gradient_feature', (req, res) => {
    res.render("gradient_feature.ejs");
});

app.get('/threecharts_feature', (req, res) => {
    res.render("threecharts_feature.ejs");
});

app.get('/baseball_feature', (req, res) => {
    res.render("baseball_feature.ejs");
});

app.get('/building_feature', (req, res) => {
    res.render("featured_Project.ejs");
});



app.get('/testimonials', (req, res) => {
    res.render("testimonials.ejs");
});

// app.post('/mail', async (req, res) => {
//     await utils
//         .sendMessage(req.body.sub, req.body.txt)
//         .then(() => {
//             res.send({ result: "success" });
//         })
//         .catch(() => {
//             res.send({ result: "failure" });
//         });
// });

// app.use((err, req, res, next) => {
//     console.log(err);
//     res.render("error.ejs");
// });

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});