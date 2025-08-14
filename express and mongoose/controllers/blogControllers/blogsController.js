import BlogPost from '../../models/post_model.js';



//post a blog
let addBlog =async (req, res) => {
  try {
    const { title, description, author } = req.body;
    
    // Validate required fields
    if (!title || !description || !author) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const blog = new BlogPost({
      title,
      description,
      author
    });

    const result = await blog.save();
    res.status(201).json(result);
  } catch (error) {
    console.error('Error saving blog post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET all blogs
let getBlogs = async (req, res) => {
  try {
    const blogs = await BlogPost.find();
    res.json(blogs);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET single blog by ID
let getBlogById = async (req, res) => {
  try {
    const blog = await BlogPost.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    res.status(200).json(blog); // ✅ fixed here
  } catch (error) {
    console.error('Error fetching blog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

//Update a blog
let updateBlog=async (req, res) => {
  try {
    const { title, description, author } = req.body;
    const updatedBlog = await BlogPost.findByIdAndUpdate(
      req.params.id,
      { title, description, author },
      { new: true, runValidators: true }
    );

    if (!updatedBlog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    res.json(updatedBlog);
  } catch (error) {
    console.error('Error updating blog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


//delete a blog
let deleteBlog=async (req, res) => {
  try {
    const deletedBlog = await BlogPost.findByIdAndDelete(req.params.id);
    if (!deletedBlog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('Error deleting blog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
export {addBlog, getBlogs, getBlogById, updateBlog, deleteBlog };
