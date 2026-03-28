const { link } = require("joi");
const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
  class11phy: [
    {
      title: String,
      link: String,
    }
  ],
  class11eng: [
    {
      title: String,
      link: String,
    }
  ],
  class12phy: [
    {
      title: String,
      link: String,
    }
  ],
  class12eng: [
    {
      title: String,
      link: String,
    }
  ]

});

const quiz = mongoose.model("quiz", quizSchema);
module.exports = { quiz };

const topicSchema = new mongoose.Schema({
  title: String,
  image: String,
  videoIframe: String,
  description: String,
});

const chapterSchema = new mongoose.Schema({
  chapterName: String,
  chapterNumber: Number,
  topics: [topicSchema],
  noteslink: String,
});

const class11physics = mongoose.model("class11_physics", chapterSchema);
const class11english = mongoose.model("class11_english", chapterSchema);
const class12physics = mongoose.model("class12_physics", chapterSchema);
const class12english = mongoose.model("class12_english", chapterSchema);

module.exports = {
  class11physics,
  class11english,
  class12physics,
  class12english
};
