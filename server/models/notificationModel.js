const mongoose = require('mongoose');
const schema = mongoose.Schema;
const objectId = mongoose.Schema.Types.ObjectId;

const notificationSchema = new schema({

})

module.exports = mongoose.model('Notification', notificationSchema);