const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    employeeId: { type: String },
    dept: { type: String },
    attritionPrediction: { type: String }, 
    riskScore: { type: Number },
    keyFactors: [
        { feature: String, impact: Number, description: String }
    ],
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Employee', EmployeeSchema);