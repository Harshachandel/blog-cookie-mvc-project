const Blog = require("../model/blog.model");
const fs = require("fs");
const path = require("path");
const { successResponse, errorResponse } = require("../utils/response");

// CREATE BLOG
exports.createBlog = async (req, res) => {
  try {
    const { title, category, content } = req.body;

    const blog_image = req.file ? req.file.filename : null;

    const blog = await Blog.create({
      title,
      category,
      content,
      blog_image,
    });

    return successResponse(res, "Blog added successfully", blog);

  } catch (err) {
    return errorResponse(res, err);
  }
};


// GET ALL BLOGS
exports.getAllBlogs = async (req, res) => {
  try {
    const records = await Blog.find();

    const updatedRecords = records.map((ele) => {
      return {
        _id: ele._id,
        ...ele._doc,
        blog_image: ele.blog_image
          ? `${process.env.SERVER}/uploads/${ele.blog_image}`
          : process.env.DUMMY_IMAGE_URL,
      };
    });

    return successResponse(res, "All blogs fetched", updatedRecords);

  } catch (err) {
    return errorResponse(res, err);
  }
};


// GET BLOG BY ID
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return errorResponse(res, "Blog not found");
    }

    const updatedBlog = {
      ...blog._doc,
      blog_image: blog.blog_image
        ? `${process.env.SERVER}/uploads/${blog.blog_image}`
        : process.env.DUMMY_IMAGE_URL,
    };

    return successResponse(res, "Blog fetched", updatedBlog);

  } catch (err) {
    return errorResponse(res, err);
  }
};


// UPDATE BLOG
exports.updateBlog = async (req, res) => {
  try {
    const { title, category, content } = req.body;

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return errorResponse(res, "Blog not found");
    }

    let blog_image = blog.blog_image;

    // If new image uploaded → delete old image
    if (req.file) {
      if (blog.blog_image) {
        const imgPath = path.join(
          __dirname,
          "../uploads",
          blog.blog_image
        );

        if (fs.existsSync(imgPath)) {
          fs.unlinkSync(imgPath);
        }
      }

      blog_image = req.file.filename;
    }

    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      {
        title,
        category,
        content,
        blog_image,
      },
      { new: true }
    );

    return successResponse(res, "Blog updated successfully", updatedBlog);

  } catch (err) {
    return errorResponse(res, err);
  }
};


// DELETE BLOG
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return errorResponse(res, "Blog not found");
    }

    // delete image from uploads folder
    if (blog.blog_image) {
      const imgPath = path.join(
        __dirname,
        "../uploads",
        blog.blog_image
      );

      if (fs.existsSync(imgPath)) {
        fs.unlinkSync(imgPath);
      }
    }

    await Blog.findByIdAndDelete(req.params.id);

    return successResponse(res, "Blog deleted successfully");

  } catch (err) {
    return errorResponse(res, err);
  }
};
