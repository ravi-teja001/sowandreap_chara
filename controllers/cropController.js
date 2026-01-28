const Crop = require('../models/Crop');

// Get all crops
const getAllCrops = async (req, res) => {
  try {
    const crops = await Crop.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: crops.length,
      data: crops
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};

// Get single crop by ID
const getCropById = async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    
    if (!crop) {
      return res.status(404).json({
        success: false,
        error: 'Crop not found'
      });
    }
    
    res.json({
      success: true,
      data: crop
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};

// Create new crop
const createCrop = async (req, res) => {
  try {
    const crop = new Crop(req.body);
    const savedCrop = await crop.save();
    
    res.status(201).json({
      success: true,
      data: savedCrop
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: error.message
    });
  }
};

// Update crop
const updateCrop = async (req, res) => {
  try {
    const crop = await Crop.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!crop) {
      return res.status(404).json({
        success: false,
        error: 'Crop not found'
      });
    }
    
    res.json({
      success: true,
      data: crop
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: error.message
    });
  }
};

// Delete crop
const deleteCrop = async (req, res) => {
  try {
    const crop = await Crop.findByIdAndDelete(req.params.id);
    
    if (!crop) {
      return res.status(404).json({
        success: false,
        error: 'Crop not found'
      });
    }
    
    res.json({
      success: true,
      data: crop
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};

module.exports = {
  getAllCrops,
  getCropById,
  createCrop,
  updateCrop,
  deleteCrop
};
