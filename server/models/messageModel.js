const mongoose = require('mongoose');
const schema = mongoose.Schema;
const objectId = mongoose.Schema.Types.ObjectId;

const messageSchema = new schema({

})

module.exports = mongoose.model('Message', messageSchema);