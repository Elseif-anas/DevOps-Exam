const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('✅ Connected to MongoDB!\n');
  
  // Get database name
  const dbName = mongoose.connection.db.databaseName;
  console.log(`📦 Database Name: ${dbName}\n`);
  
  // List all collections
  const collections = await mongoose.connection.db.listCollections().toArray();
  console.log('📂 Collections in database:');
  collections.forEach(col => {
    console.log(`   - ${col.name}`);
  });
  console.log('');
  
  // Get Task collection data
  if (collections.find(col => col.name === 'tasks')) {
    const Task = mongoose.model('Task', new mongoose.Schema({
      title: String,
      completed: Boolean,
      createdAt: Date
    }));
    
    const tasks = await Task.find();
    console.log(`📝 Total Tasks: ${tasks.length}\n`);
    
    if (tasks.length > 0) {
      console.log('📋 All Tasks:');
      console.log('─'.repeat(80));
      tasks.forEach((task, index) => {
        console.log(`${index + 1}. ${task.completed ? '✓' : '○'} ${task.title}`);
        console.log(`   ID: ${task._id}`);
        console.log(`   Completed: ${task.completed}`);
        console.log(`   Created: ${task.createdAt}`);
        console.log('─'.repeat(80));
      });
      
      // Statistics
      const completed = tasks.filter(t => t.completed).length;
      const pending = tasks.length - completed;
      console.log(`\n📊 Statistics:`);
      console.log(`   Total: ${tasks.length}`);
      console.log(`   Completed: ${completed}`);
      console.log(`   Pending: ${pending}`);
    } else {
      console.log('⚠️  No tasks found. Add some tasks through the frontend!');
    }
  } else {
    console.log('⚠️  Tasks collection not found. The database will be created when you add your first task.');
  }
  
  mongoose.connection.close();
  console.log('\n✅ Connection closed.');
})
.catch((err) => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
