const mongoose = require('mongoose');
const schema = mongoose.Schema;
const objectId = mongoose.Schema.Types.ObjectId;

const userSchema = new schema({

});

module.exports = mongoose.model('User', userSchema);