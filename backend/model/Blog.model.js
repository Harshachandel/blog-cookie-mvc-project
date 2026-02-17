
const { Schema, model } = require("mongoose");
const { commonString } = require("../utils/common");

const blogSchema = new Schema({
  title: commonString,
  category: commonString,
  blog_image: {
    type: String,
    default: null
  },
  content: {
    type: String,
    required: [true, "Content is required"]
  },
  
  // author: {
  //   type: Schema.Types.ObjectId,
  //   ref: "User",
  //   required: true
  // }

}, {
  timestamps: true
});

const Blog = model("Blog", blogSchema);

module.exports = Blog;

