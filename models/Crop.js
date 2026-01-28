const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['vegetable', 'fruit', 'grain', 'herb', 'other']
  },
  plantingDate: {
    type: Date,
    required: true
  },
  expectedHarvestDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['planned', 'planted', 'growing', 'ready', 'harvested'],
    default: 'planned'
  },
  field: {
    type: String,
    required: true
  },
  quantity: {
    planted: Number,
    unit: {
      type: String,
      enum: ['seeds', 'plants', 'kg', 'acres'],
      default: 'seeds'
    }
  },
  notes: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

cropSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Crop', cropSchema);
