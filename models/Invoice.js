const mongoose = require('mongoose');

const InvoiceSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  dueDate: Date,
  status: { type: String, enum: ['unpaid', 'paid', 'overdue'], default: 'unpaid' },
  items: [{
    description: String,
    amount: Number,
  }]
}, { timestamps: true });

module.exports = mongoose.model("Invoice",InvoiceSchema);