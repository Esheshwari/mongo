const mongoose = require('mongoose');
main().then((res) => {console.log('Connected to MongoDB');})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

}
const { Schema } = mongoose;

const userSchema = new Schema({
  title: String, // String is shorthand for {type: String}
  author: String,
  body: String,
  comments: [{ body: String, date: Date }],
  date: { type: Date, default: Date.now },
  hidden: Boolean,
  meta: {
    votes: Number,
    favs: Number
  }
});
const User = mongoose.model("User", userSchema);
//const User = mongoose.model("employee", userSchema);
const user1=new User({
  title: String, // String is shorthand for {type: String}
  author: String,
  body: String
  });

  user1.save();