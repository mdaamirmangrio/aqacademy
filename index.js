const express = require("express");
require("dotenv").config();
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const {
    class11physics,
    class11english,
    class12physics,
    class12english,
    quiz
} = require("./models/schema");

const session = require("express-session");

app.use(
    session({
        secret: "mySecretKey",
        resave: false,
        saveUninitialized: false,
        saveUninitialized: false,
        cookie: {
            secure: false,
        },
    })
);

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());

function isAdmin(req, res, next) {
  if (req.session.isAdmin) return next();

  // Redirect to login page with current URL as a query parameter
  const redirectUrl = encodeURIComponent(req.originalUrl);
  res.redirect(`/admin/login?redirect=${redirectUrl}`);
}



PORT = process.env.PORT || 3000;

main()
    .then((res) => {
        console.log("databse connected");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(process.env.MONGO_URI);
}
app.get("/admin/login", (req, res) => {
    res.render("login", { session: req.session });
});

app.post("/admin/login", (req, res) => {
  const { email, password } = req.body;
  const redirectTo = req.query.redirect || "/";

  if (email === "admin@aqacademy.com" && password === "admin1234") {
    req.session.isAdmin = true;
    req.session.save(() => {
      console.log("Redirecting back to:", redirectTo);
      res.redirect(redirectTo);
    });
  } else {
    res.send("❌ Invalid credentials");
  }
});

app.get("/admin/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/");
    });
});

async function getQuizData() {
  return await quiz.findOne({});
}


/// Main Routes
app.get("/", (req, res) => {
    res.render("home", { session: req.session });
});
app.get("/11", (req, res) => {
    res.render("class11", { session: req.session });
});
app.get("/12", (req, res) => {
    res.render("class12", { session: req.session });
});

// quiz pages // 
app.get("/quiz", (req, res) => {
    res.render("quiz", { session: req.session });
});

app.get("/quiz/class11/physics", async (req, res) => {
  const quizData = await getQuizData();
  res.render("quiz/phy11quiz", { quizData, session: req.session });
});
// ============================================= //



/// subject routes for each class //
app.get("/11/physics11", async(req, res) => {
    const physics11 = await class11physics.find({});
    res.render("class11/physics11", { physics11, session: req.session });
});

app.get("/12/physics12", async(req, res) => {
    const physics12 = await class12physics.find({});
    res.render("class12/physics12.ejs", { physics12, session: req.session });
});

app.get("/11/english11", async(req, res) => {
    const english11 = await class11english.find({});
    res.render("class11/english11", { english11, session: req.session });
});

app.get("/12/english12", async(req, res) => {
    const english12 = await class12english.find({});
    res.render("class12/english12.ejs", { english12, session: req.session });
});


// ============================================= //



//// topic list of each chapter for each subject ///
app.get("/11/physics11/topics/:chapterId", async(req, res) => {
    const { chapterId } = req.params;
    const chapter = await class11physics.findById(chapterId);
    if (!chapter) {
        return res.status(404).send("Chapter not found");
    }
    res.render("class11/topiclistphy.ejs", { chapter, session: req.session });
});

app.get("/12/physics12/topics/:chapterId", async(req, res) => {
    const { chapterId } = req.params;
    const chapter = await class12physics.findById(chapterId);
    if (!chapter) {
        return res.status(404).send("Chapter not found");
    }
    res.render("class12/topiclistphy.ejs", { chapter, session: req.session  });
});

app.get("/11/english11/topics/:chapterId", async(req, res) => {
    const { chapterId } = req.params;
    const chapter = await class11english.findById(chapterId);
    if (!chapter) {
        return res.status(404).send("Chapter not found");
    }
    res.render("class11/topiclisteng.ejs", { chapter, session: req.session });
});

app.get("/12/english12/topics/:chapterId", async(req, res) => {
    const { chapterId } = req.params;
    const chapter = await class12english.findById(chapterId);
    if (!chapter) {
        return res.status(404).send("Chapter not found");
    }
    res.render("class12/topiclisteng.ejs", { chapter, session: req.session });
});
// ============================================= //


// //// ADMIN ROUTES /////




app.get("/admin/addchapters", isAdmin, (req, res) => {
    res.render("admin/addchapters", { session: req.session});
});


// ============================================= //

// -- chapters data addition in every subject --//
app.post("/admin/physics11/chapter/add", async(req, res) => {
    const { chapterName, chapterNumber, noteslink } = req.body;
    const newChapter = new class11physics({
        chapterName,
        chapterNumber,
        noteslink,
        topics: [],
    });
    await newChapter.save();
    res.status(201).send("✅ Chapter added successfully to Class 11 Physics");
});

app.post("/admin/physics12/chapter/add", async(req, res) => {
    const { chapterName, chapterNumber, noteslink } = req.body;
    const newChapter = new class12physics({
        chapterName,
        chapterNumber,
        noteslink,
        topics: [],
    });
    await newChapter.save();
    res.status(201).send("✅ Chapter added successfully to Class 12 Physics");
});

app.post("/admin/english11/chapter/add", async(req, res) => {
    const { chapterName, chapterNumber, noteslink } = req.body;
    const newChapter = new class11english({
        chapterName,
        chapterNumber,
        noteslink,
        topics: [],
    });
    await newChapter.save();
    res.status(201).send("✅ Chapter added successfully to Class 11 English");
});

app.post("/admin/english12/chapter/add", async(req, res) => {
    const { chapterName, chapterNumber, noteslink } = req.body;
    const newChapter = new class12english({
        chapterName,
        chapterNumber,
        noteslink,
        topics: [],
    });
    await newChapter.save();
    res.status(201).send("✅ Chapter added successfully to Class 12 English");
});

// ============================================= //


//-- showing form page for adding details of topics of every subject  --//
app.post("/admin/addtopics11phy/:chapterId", isAdmin, (req, res) => {
    const { chapterId } = req.params;
    res.render("class11/newtopicphy", { chapterId, session: req.session });
});
app.post("/admin/addtopics11eng/:chapterId", isAdmin, (req, res) => {
    const { chapterId } = req.params;
    res.render("class11/newtopiceng", { chapterId, session: req.session });
});

app.post("/admin/addtopics12phy/:chapterId", isAdmin, (req, res) => {
    const { chapterId } = req.params;
    res.render("class12/newtopicphy", { chapterId, session: req.session });
});
app.post("/admin/addtopics12eng/:chapterId", isAdmin, (req, res) => {
    const { chapterId } = req.params;
    res.render("class12/newtopiceng", { chapterId, session: req.session });
});

// ============================================= //


// --- adding data or details of topics in database for every subject --// 
app.post("/admin/phy11/topics/:chapterId", async(req, res) => {
    try {
        const { chapterId } = req.params;
        const { title, image, videoIframe, description } = req.body;
        const chapter = await class11physics.findById(chapterId);
        if (!chapter) return res.status(404).send("❌ Chapter not found");

        const newTopic = {
            title,
            image,
            videoIframe,
            description,
        };

        await chapter.topics.push(newTopic);
        await chapter.save();
        res.status(201).send("✅ Topic added successfully");
    } catch (err) {
        console.error("❌ Error adding topic:", err);
        res.status(500).send("Internal server error");
    }
});

app.post("/admin/eng11/topics/:chapterId", async(req, res) => {
    try {
        const { chapterId } = req.params;
        const { title, image, videoIframe, description } = req.body;
        const chapter = await class11english.findById(chapterId);
        if (!chapter) return res.status(404).send("❌ Chapter not found");

        const newTopic = {
            title,
            image,
            videoIframe,
            description,
        };

        await chapter.topics.push(newTopic);
        await chapter.save();
        res.status(201).send("✅ Topic added successfully");
    } catch (err) {
        res.status(500).send("Internal server error");
    }
});

app.post("/admin/phy12/topics/:chapterId", async(req, res) => {
    try {
        const { chapterId } = req.params;
        const { title, image, videoIframe, description } = req.body;
        const chapter = await class12physics.findById(chapterId);
        if (!chapter) return res.status(404).send("❌ Chapter not found");

        const newTopic = {
            title,
            image,
            videoIframe,
            description,
        };

        await chapter.topics.push(newTopic);
        await chapter.save();
        res.status(201).send("✅ Topic added successfully");
    } catch (err) {
        console.error("❌ Error adding topic:", err);
        res.status(500).send("Internal server error");
    }
});

app.post("/admin/eng12/topics/:chapterId", async(req, res) => {
    try {
        const { chapterId } = req.params;
        const { title, image, videoIframe, description } = req.body;
        const chapter = await class12english.findById(chapterId);
        if (!chapter) return res.status(404).send("❌ Chapter not found");

        const newTopic = {
            title,
            image,
            videoIframe,
            description,
        };

        await chapter.topics.push(newTopic);
        await chapter.save();
        res.status(201).send("✅ Topic added successfully");
    } catch (err) {
        console.error("❌ Error adding topic:", err);
        res.status(500).send("Internal server error");
    }
});

// ============================================= //


//--- delete chapter with details for every subject ---//
app.get("/physics11/delete/:chapter_id", isAdmin, async(req, res) => {
    try {
        const { chapter_id } = req.params;
        await class11physics.findByIdAndDelete(chapter_id);
        res.redirect("/11/physics11");
    } catch (err) {
        console.error(err);
        res.status(500).send("Internal Server Error");
    }
});


app.get("/physics12/delete/:chapter_id", isAdmin, async(req, res) => {
    try {
        const { chapter_id } = req.params;
        await class12physics.findByIdAndDelete(chapter_id);
        res.redirect("/12/physics12");
    } catch (err) {
        console.error(err);
        res.status(500).send("Internal Server Error");
    }
});

app.get("/11/english11/delete/:chapter_id", isAdmin, async(req, res) => {
    try {
        const { chapter_id } = req.params;
        await class11english.findByIdAndDelete(chapter_id);
        res.redirect("/11/english11");
    } catch (err) {
        console.error(err);
        res.status(500).send("Internal Server Error");
    }
});

app.get("/12/english12/delete/:chapter_id", isAdmin, async(req, res) => {
    try {
        const { chapter_id } = req.params;
        await class12english.findByIdAndDelete(chapter_id);
        res.redirect("/12/english12");
    } catch (err) {
        console.error(err);
        res.status(500).send("Internal Server Error");
    }
});


//// topic details page for each topic ///

app.get("/physics11/:chapterId/:topicId", async(req, res) => {
    try {
        const { chapterId, topicId } = req.params;

        const chapter = await class11physics.findById(chapterId);
        if (!chapter) return res.status(404).send("❌ Chapter not found");

        const topic = chapter.topics.id(topicId);
        if (!topic) return res.status(404).send("❌ Topic not found");

        res.render("class11/topicDetailsPhy", { chapter, topic, session: req.session });
    } catch (err) {
        console.error("❌ Error fetching topic:", err);
        res.status(500).send("Server error");
    }
});

app.get("/english11/:chapterId/:topicId", async(req, res) => {
    try {
        const { chapterId, topicId } = req.params;

        const chapter = await class11english.findById(chapterId);
        if (!chapter) return res.status(404).send("❌ Chapter not found");

        const topic = chapter.topics.id(topicId);
        if (!topic) return res.status(404).send("❌ Topic not found");

        res.render("class11/topicDetailsEng", { chapter, topic, session: req.session });
    } catch (err) {
        console.error("❌ Error fetching topic:", err);
        res.status(500).send("Server error");
    }
});



app.get("/physics12/:chapterId/:topicId", async(req, res) => {
    try {
        const { chapterId, topicId } = req.params;

        const chapter = await class12physics.findById(chapterId);
        if (!chapter) return res.status(404).send("❌ Chapter not found");

        const topic = chapter.topics.id(topicId);
        if (!topic) return res.status(404).send("❌ Topic not found");

        res.render("class12/topicDetailsPhy", { chapter, topic, session: req.session });
    } catch (err) {
        console.error("❌ Error fetching topic:", err);
        res.status(500).send("Server error");
    }
});


app.get("/english12/:chapterId/:topicId", async(req, res) => {
    try {
        const { chapterId, topicId } = req.params;

        const chapter = await class12english.findById(chapterId);
        if (!chapter) return res.status(404).send("❌ Chapter not found");

        const topic = chapter.topics.id(topicId);
        if (!topic) return res.status(404).send("❌ Topic not found");

        res.render("class12/topicDetailsEng", { chapter, topic, session: req.session });
    } catch (err) {
        console.error("❌ Error fetching topic:", err);
        res.status(500).send("Server error");
    }
});

// ============================================= //


//-- edit form for chapters updation: --//

app.get("/11/physics11/edit/:chapterId", isAdmin, async(req, res) => {
    const { chapterId } = req.params;
    const chapter = await class11physics.findById(chapterId);
    if (!chapter) {
        return res.status(404).send("Chapter not found");
    }
    res.render("class11/editChPhy", { chapter, session: req.session });
});

app.get("/11/english11/edit/:chapterId", isAdmin, async(req, res) => {
    const { chapterId } = req.params;
    const chapter = await class11english.findById(chapterId);
    if (!chapter) {
        return res.status(404).send("Chapter not found");
    }
    res.render("class11/editChEng", { chapter, session: req.session });
});

app.get("/12/physics12/edit/:chapterId", isAdmin, async(req, res) => {
    const { chapterId } = req.params;
    const chapter = await class12physics.findById(chapterId);
    if (!chapter) {
        return res.status(404).send("Chapter not found");
    }
    res.render("class12/editChPhy", { chapter, session: req.session });
});

app.get("/12/english12/edit/:chapterId", isAdmin, async(req, res) => {
    const { chapterId } = req.params;
    const chapter = await class12english.findById(chapterId);
    if (!chapter) {
        return res.status(404).send("Chapter not found");
    }
    res.render("class12/editChEng", { chapter, session: req.session });
});
// ============================================= //


//--- edit the chapter details of every subject ---//
app.put("/11/physics11/edit/:chapter_id", async(req, res) => {
    try {
        const { chapter_id } = req.params;
        const { chapterName, chapterNumber, noteslink } = req.body;
        const updatedChapter = await class11physics.findByIdAndUpdate(
            chapter_id, { chapterName, chapterNumber, noteslink }, { new: true, runValidators: true }
        );
        if (!updatedChapter) {
            return res.status(404).send("❌ Chapter not found");
        }
        res.redirect("/11/physics11");
    } catch (err) {
        res.status(500).send("Server error while updating chapter");
    }
});
app.put("/11/english11/edit/:chapter_id", async(req, res) => {
    try {
        const { chapter_id } = req.params;
        const { chapterName, chapterNumber, noteslink } = req.body;
        const updatedChapter = await class11english.findByIdAndUpdate(
            chapter_id, { chapterName, chapterNumber, noteslink }, { new: true, runValidators: true }
        );
        if (!updatedChapter) {
            return res.status(404).send("❌ Chapter not found");
        }
        res.redirect("/11/english11");
    } catch (err) {
        res.status(500).send("Server error while updating chapter");
    }
});
app.put("/12/physics12/edit/:chapter_id", async(req, res) => {
    try {
        const { chapter_id } = req.params;
        const { chapterName, chapterNumber, noteslink } = req.body;
        const updatedChapter = await class12physics.findByIdAndUpdate(
            chapter_id, { chapterName, chapterNumber, noteslink }, { new: true, runValidators: true }
        );
        if (!updatedChapter) {
            return res.status(404).send("❌ Chapter not found");
        }
        res.redirect("/12/physics12");
    } catch (err) {
        res.status(500).send("Server error while updating chapter");
    }
});
app.put("/12/english12/edit/:chapter_id", async(req, res) => {
    try {
        const { chapter_id } = req.params;
        const { chapterName, chapterNumber, noteslink } = req.body;

        const updatedChapter = await class12english.findByIdAndUpdate(
            chapter_id, { chapterName, chapterNumber, noteslink }, { new: true, runValidators: true }
        );

        if (!updatedChapter) {
            return res.status(404).send("❌ Chapter not found");
        }
        res.redirect("/12/english12");
    } catch (err) {
        res.status(500).send("Server error while updating chapter");
    }
});
// ============================================= //


// delete any specific topic with details from any chapter //
app.get("/11/physics11/delete/topic/:chapter_id/:topic_id", isAdmin, async(req, res) => {
    try {
        const { chapter_id, topic_id } = req.params;
        await class11physics.findByIdAndUpdate(chapter_id, {
            $pull: { topics: { _id: topic_id } },
        });
        res.redirect(`/11/physics11/topics/${chapter_id}`);
    } catch (err) {
        res.status(500).send("Failed to delete topic");
    }
});

app.get("/11/english11/delete/topic/:chapter_id/:topic_id", isAdmin, async(req, res) => {
    try {
        const { chapter_id, topic_id } = req.params;
        await class11english.findByIdAndUpdate(chapter_id, {
            $pull: { topics: { _id: topic_id } },
        });
        res.redirect(`/11/english11/topics/${chapter_id}`);
    } catch (err) {
        res.status(500).send("Failed to delete topic");
    }
});

app.get("/12/english12/delete/topic/:chapter_id/:topic_id",  isAdmin, async(req, res) => {
    try {
        const { chapter_id, topic_id } = req.params;
        await class12english.findByIdAndUpdate(chapter_id, {
            $pull: { topics: { _id: topic_id } },
        });
        res.redirect(`/12/english12/topics/${chapter_id}`);
    } catch (err) {
        res.status(500).send("Failed to delete topic");
    }
});

app.get("/12/physics12/delete/topic/:chapter_id/:topic_id", isAdmin, async(req, res) => {
    try {
        const { chapter_id, topic_id } = req.params;
        await class12physics.findByIdAndUpdate(chapter_id, {
            $pull: { topics: { _id: topic_id } },
        });
        res.redirect(`/12/physics12/topics/${chapter_id}`);
    } catch (err) {
        res.status(500).send("Failed to delete topic");
    }
});
// ============================================= //



// showing edit form page to edit the topic details of each chapter //
app.get("/11/physics11/edit/topic/:chapter_id/:topic_id", isAdmin, async(req, res) => {
    const { chapter_id, topic_id } = req.params;
    const chapter = await class11physics.findById(chapter_id);
    const topic = chapter.topics.id(topic_id);
    res.render("class11/topicEditPhy", { chapter, topic, session: req.session });
})
app.get("/11/english11/edit/topic/:chapter_id/:topic_id", isAdmin, async(req, res) => {
    const { chapter_id, topic_id } = req.params;
    const chapter = await class11english.findById(chapter_id);
    const topic = await chapter.topics.id(topic_id);
    res.render("class11/topicEditEng", { chapter, topic, session: req.session });
})
app.get("/12/physics12/edit/topic/:chapter_id/:topic_id", isAdmin, async(req, res) => {
    const { chapter_id, topic_id } = req.params;
    const chapter = await class12physics.findById(chapter_id);
    const topic = await chapter.topics.id(topic_id);
    res.render("class12/topicEditPhy", { chapter, topic, session: req.session });
})
app.get("/12/english12/edit/topic/:chapter_id/:topic_id", isAdmin, async(req, res) => {
        const { chapter_id, topic_id } = req.params;
        const chapter = await class12english.findById(chapter_id);
        const topic = await chapter.topics.id(topic_id);
        res.render("class12/topicEditEng", { chapter, topic, session: req.session });
    })
    // ============================================= //



//-- routes to edit data, getting from topic edit form ---//

app.put("/11/physics11/:chapter_id/topic/:topic_id", async(req, res) => {
    const { chapter_id, topic_id } = req.params;
    const { title, image, videoIframe, description } = req.body;
    const chapter = await class11physics.findById(chapter_id);
    const topic = chapter.topics.id(topic_id);
    topic.title = title;
    topic.image = image;
    topic.videoIframe = videoIframe;
    topic.description = description;
    await chapter.save();
    res.redirect(`/11/physics11/topics/${chapter_id}`);
})

app.put("/11/english11/:chapter_id/topic/:topic_id", async(req, res) => {
    const { chapter_id, topic_id } = req.params;
    const { title, image, videoIframe, description } = req.body;
    const chapter = await class11english.findById(chapter_id);
    const topic = chapter.topics.id(topic_id);
    topic.title = title;
    topic.image = image;
    topic.videoIframe = videoIframe;
    topic.description = description;
    await chapter.save();
    res.redirect(`/11/english11/topics/${chapter_id}`);
})
app.put("/12/physics12/:chapter_id/topic/:topic_id", async(req, res) => {
    const { chapter_id, topic_id } = req.params;
    const { title, image, videoIframe, description } = req.body;
    const chapter = await class12physics.findById(chapter_id);
    const topic = chapter.topics.id(topic_id);
    topic.title = title;
    topic.image = image;
    topic.videoIframe = videoIframe;
    topic.description = description;
    await chapter.save();
    res.redirect(`/12/physics12/topics/${chapter_id}`);
})
app.put("/12/english12/:chapter_id/topic/:topic_id", async(req, res) => {
        const { chapter_id, topic_id } = req.params;
        const { title, image, videoIframe, description } = req.body;
        const chapter = await class12english.findById(chapter_id);
        const topic = chapter.topics.id(topic_id);
        topic.title = title;
        topic.image = image;
        topic.videoIframe = videoIframe;
        topic.description = description;
        await chapter.save();
        res.redirect(`/12/english12/topics/${chapter_id}`);
    })
    // ============================================= //


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});