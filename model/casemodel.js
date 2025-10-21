const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['Open', 'In Progress', 'Closed'], default: 'Open' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'user' }, // links to user
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'customers' }, // links to customer
  createdAt: { type: Date, default: Date.now }
});



const cases=mongoose.model('cases',caseSchema)

module.exports=cases