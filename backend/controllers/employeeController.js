const Employee = require('../models/Employee');
const axios = require('axios');
const fs = require('fs');
const csv = require('csv-parser');

exports.getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({ uploadedBy: req.user.id }).sort({ riskScore: -1 });
        res.json(employees);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.uploadEmployees = async (req, res) => {
    try {
        if (!req.file) return res.status(400).send('No file uploaded');

        const results = [];
        const filePath = req.file.path;
        
        const VALID_KEYWORDS = [
            'age', 'department', 'distancefromhome', 'education', 'educationfield', 
            'gender', 'jobrole', 'joblevel', 'maritalstatus', 'monthlyincome', 
            'salary', 'income', 'numcompaniesworked', 'overtime', 'percentsalaryhike', 
            'totalworkingyears', 'trainingtimeslastyear', 'yearsatcompany', 
            'yearswithcurrmanager', 'employeenumber', 'id'
        ];

        let headersValidated = false;
        let validationError = "";

        fs.createReadStream(filePath)
            .pipe(csv({ mapHeaders: ({ header }) => header.trim() })) 
            .on('headers', (headers) => {
                const safeHeaders = headers.map(h => h.toLowerCase().replace(/^\uFEFF/, ''));

                const matchCount = safeHeaders.filter(h => VALID_KEYWORDS.includes(h)).length;

                if (matchCount < 3) {
                    headersValidated = false;
                    validationError = `File doesn't look like employee data. Found only ${matchCount} matching columns.`;
                    console.log(`❌ Rejecting file. Headers found: ${safeHeaders}`);
                } else {
                    headersValidated = true;
                    console.log(`✅ File Accepted. Matched ${matchCount} relevant columns.`);
                }
            })
            .on('data', (data) => {
                if (headersValidated) {
                    for(let key in data) {
                        if(!isNaN(data[key])) data[key] = Number(data[key]);
                    }
                    results.push(data);
                }
            })
            .on('end', async () => {
                try { fs.unlinkSync(filePath); } catch(e) {}

                if (!headersValidated || results.length === 0) {
                    return res.status(400).json({ 
                        msg: validationError || "File is empty or invalid." 
                    });
                }

                try {
                    const pythonUrl = process.env.PYTHON_API_URL || 'http://127.0.0.1:5001/predict';
                    const response = await axios.post(pythonUrl, results, {
                        headers: { 'X-Internal-Secret': process.env.INTERNAL_API_KEY }
                    });

                    await Employee.deleteMany({ uploadedBy: req.user.id });

                    const newRecords = response.data.map((prediction, index) => {
                        return {
                            uploadedBy: req.user.id,
                            employeeId: prediction.EmployeeID || `ROW_${index}`,
                            dept: results[index].Department || results[index].Dept || "General", 
                            attritionPrediction: prediction.Attrition,
                            riskScore: prediction.RiskScore,
                            keyFactors: prediction.KeyFactors
                        };
                    });

                    await Employee.insertMany(newRecords);
                    res.json(newRecords);

                } catch (err) {
                    console.error("AI Error:", err.message);
                    res.status(500).send('AI Processing Failed');
                }
            });

    } catch (err) {
        console.error(err);
        res.status(500).send('Upload Error');
    }
};

exports.clearEmployees = async (req, res) => {
    try {
        await Employee.deleteMany({ uploadedBy: req.user.id });
        res.json({ msg: "Your data cleared successfully" });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};