import mongoose from 'mongoose';
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const BlogPost = new Schema({
    id: {
        type: ObjectId,
       
        
        
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
   
    author: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

let BlogPostModel = mongoose.model('BlogPosts', BlogPost);

export default BlogPostModel;