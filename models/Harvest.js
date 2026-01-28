const mongoose = require('mongoose');

const harvestSchema = new mongoose.Schema({
  crop: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Crop',
    required: true
  },
  harvestDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  quantity: {
    amount: {
      type: Number,
      required: true
    },
    unit: {
      type: String,
      enum: ['kg', 'tons', 'bushels', 'crates', 'boxes'],
      required: true
    }
  },
  quality: {
    type: String,
    enum: ['excellent', 'good', 'fair', 'poor'],
    default: 'good'
  },
  marketPrice: {
    amount: Number,
    currency: {
      type: String,
      default: 'USD'
    }
  },
  notes: {
    type: String,
    trim: true
  },
  harvestedBy: {
    type: String,
    required: true
  },
  storageLocation: {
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

harvestSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Harvest', harvestSchema);
