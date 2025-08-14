
import express from 'express';
import { addBlog,  getBlogs, getBlogById, updateBlog, deleteBlog } from '../../controllers/blogControllers/BlogsController.js';

const blogRoutes = express.Router();
blogRoutes.post('/add', addBlog);
blogRoutes.get('/blogs', getBlogs);
blogRoutes.get('/getblog/:id', getBlogById);
blogRoutes.put('updateblog/:id', updateBlog);
blogRoutes.delete('deleteblog/:id', deleteBlog);

export default blogRoutes;
