// mongoose-cheatsheet.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

// ==============================================
// 1. CONNECTION SETUP
// ==============================================

// Basic connection
mongoose.connect('mongodb://localhost:27017/mydatabase', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  useCreateIndex: true,
  useFindAndModify: false
});

// Connection events
mongoose.connection.on('connected', () => console.log('Connected to MongoDB'));
mongoose.connection.on('error', (err) => console.error('Connection error:', err));
mongoose.connection.on('disconnected', () => console.log('Disconnected from MongoDB'));

// Disconnect helper
const disconnectDB = async () => {
  await mongoose.disconnect();
  console.log('MongoDB disconnected');
};

// ==============================================
// 2. SCHEMA DEFINITION
// ==============================================

const userSchema = new Schema({
  // Basic field types
  name: { type: String, required: true },
  age: { type: Number, min: 18, max: 120 },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  
  // Complex types
  skills: [String],
  address: {
    street: String,
    city: String,
    coordinates: {
      type: [Number],  // [longitude, latitude]
      index: '2dsphere'
    }
  },
  
  // References
  bestFriend: { type: Schema.Types.ObjectId, ref: 'User' },
  friends: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  
  // Custom validation
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: (v) => /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v),
      message: props => `${props.value} is not a valid email!`
    }
  }
}, { 
  timestamps: true,  // Adds createdAt and updatedAt
  toJSON: { virtuals: true }  // Include virtuals when converting to JSON
});

// ==============================================
// 3. MODEL METHODS
// ==============================================

// Add static method
userSchema.statics.findByEmail = function(email) {
  return this.find({ email: new RegExp(email, 'i') });
};

// Add instance method
userSchema.methods.getProfile = function() {
  return {
    name: this.name,
    email: this.email,
    friends: this.friends.length
  };
};

// Add virtual property
userSchema.virtual('profileUrl').get(function() {
  return `/users/${this._id}`;
});

// Add query helper
userSchema.query.byName = function(name) {
  return this.where({ name: new RegExp(name, 'i') });
};

// Create model
const User = mongoose.model('User', userSchema);

// ==============================================
// 4. CRUD OPERATIONS
// ==============================================

async function crudOperations() {
  // Create
  const newUser = await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    age: 30
  });
  
  // Create multiple
  const users = await User.insertMany([
    { name: 'Alice', email: 'alice@example.com', age: 25 },
    { name: 'Bob', email: 'bob@example.com', age: 35 }
  ]);
  
  // Read
  const allUsers = await User.find();
  const john = await User.findOne({ name: 'John Doe' });
  const userById = await User.findById(newUser._id);
  
  // Update
  const updatedUser = await User.findOneAndUpdate(
    { _id: newUser._id },
    { age: 31 },
    { new: true } // Return updated document
  );
  
  // Delete
  await User.deleteOne({ _id: newUser._id });
}

// ==============================================
// 5. POPULATION (RELATIONSHIPS)
// ==============================================

async function populateExample() {
  const postSchema = new Schema({
    title: String,
    content: String,
    author: { type: Schema.Types.ObjectId, ref: 'User' },
    comments: [{ type: Schema.Types.ObjectId, ref: 'Comment' }]
  });
  
  const Post = mongoose.model('Post', postSchema);
  
  // Create a post with author reference
  const post = await Post.create({
    title: 'First Post',
    content: 'Hello World',
    author: (await User.findOne())._id
  });
  
  // Populate author
  const populatedPost = await Post.findById(post._id)
    .populate('author', 'name email')
    .populate({
      path: 'comments',
      options: { limit: 5, sort: { createdAt: -1 } }
    });
}

// ==============================================
// 6. AGGREGATION
// ==============================================

async function aggregationExample() {
  const results = await User.aggregate([
    { $match: { age: { $gt: 25 } } },
    { $group: { 
      _id: '$isActive',
      count: { $sum: 1 },
      averageAge: { $avg: '$age' }
    }},
    { $sort: { count: -1 } }
  ]);
}

// ==============================================
// 7. MIDDLEWARE (HOOKS)
// ==============================================

userSchema.pre('save', function(next) {
  if (this.isModified('email')) {
    this.email = this.email.toLowerCase();
  }
  next();
});

userSchema.post('save', function(doc, next) {
  console.log(`User ${doc.name} was saved`);
  next();
});

// ==============================================
// 8. TRANSACTIONS
// ==============================================

async function transferFunds(senderId, receiverId, amount) {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    const sender = await User.findByIdAndUpdate(
      senderId,
      { $inc: { balance: -amount } },
      { session, new: true }
    );
    
    if (sender.balance < 0) {
      throw new Error('Insufficient funds');
    }
    
    await User.findByIdAndUpdate(
      receiverId,
      { $inc: { balance: amount } },
      { session }
    );
    
    await session.commitTransaction();
    return 'Transfer successful';
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
}

// ==============================================
// 9. INDEXES
// ==============================================

// Create index
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ 'address.coordinates': '2dsphere' });

// Text index for search
userSchema.index({ name: 'text', 'address.city': 'text' });

// ==============================================
// 10. QUERY EXAMPLES
// ==============================================

async function queryExamples() {
  // Pagination
  const page = 2;
  const limit = 10;
  const usersPage = await User.find()
    .skip((page - 1) * limit)
    .limit(limit);
  
  // Text search
  const searchResults = await User.find(
    { $text: { $search: 'John' } },
    { score: { $meta: 'textScore' } }
  ).sort({ score: { $meta: 'textScore' } });
  
  // Using query helper
  const usersNamedJohn = await User.find().byName('john');
  
  // Using static method
  const usersByEmail = await User.findByEmail('example.com');
  
  // Using instance method
  const user = await User.findOne();
  console.log(user.getProfile());
}

// ==============================================
// MAIN EXECUTION
// ==============================================

(async () => {
  try {
    await crudOperations();
    await populateExample();
    await aggregationExample();
    await queryExamples();
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await disconnectDB();
  }
})();