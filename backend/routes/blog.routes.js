const router = require("express").Router();

const blogController = require("../controller/blog.controller"); // your blog logic
const upload = require("../middleware/upload");
const { verifyUser } = require("../middleware/verify"); // your existing session check


// router.post("/", verifyUser, blogController.createBlog);
router.post("/",upload.single("blog_image"),blogController.createBlog);

router.put("/:id",upload.single("blog_image"),blogController.updateBlog);

router.get("/", blogController.getAllBlogs);
router.get("/:id", blogController.getBlogById);
// router.put("/:id", verifyUser, blogController.updateBlog);
router.delete("/:id", verifyUser, blogController.deleteBlog);

module.exports = router;
