const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());

// Custom JSON parsing with better error handling
app.use(express.json({
    verify: (req, res, buf) => {
        try {
            JSON.parse(buf);
        } catch (e) {
            res.status(400).json({
                is_success: false,
                error: "Invalid JSON format. Please check your request body."
            });
            throw new Error('Invalid JSON');
        }
    }
}));

// Utility function to generate user_id
function generateUserId(fullName) {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const dateString = day + month + year;

    // Convert full name to lowercase and replace spaces with underscores
    const formattedName = fullName.toLowerCase().replace(/\s+/g, '_');

    return `${formattedName}_${dateString}`;
}

// Main endpoint
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. 'data' must be an array."
            });
        }

        // Process the array
        const evenNumbers = [];
        const oddNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;
        let allAlphabets = '';

        data.forEach(item => {
            const itemStr = String(item);

            // Check if it's a number
            if (!isNaN(itemStr) && itemStr.trim() !== '') {
                const num = parseFloat(itemStr);
                if (Number.isInteger(num)) {
                    if (num % 2 === 0) {
                        evenNumbers.push(itemStr);
                    } else {
                        oddNumbers.push(itemStr);
                    }
                    sum += num;
                }
            }
            // Check if it's an alphabet (single or multiple characters)
            else if (/^[a-zA-Z]+$/.test(itemStr)) {
                alphabets.push(itemStr.toUpperCase());
                allAlphabets += itemStr;
            }
            // Check if it's a special character
            else if (/^[^a-zA-Z0-9\s]+$/.test(itemStr)) {
                specialCharacters.push(itemStr);
            }
        });

        // Generate concatenated string with alternating caps in reverse order
        let concatString = '';
        const reversedAlphabets = allAlphabets.split('').reverse();
        reversedAlphabets.forEach((char, index) => {
            if (index % 2 === 0) {
                concatString += char.toUpperCase();
            } else {
                concatString += char.toLowerCase();
            }
        });

        // Generate user_id (using a default name for demo)
        const user_id = generateUserId("john doe");

        // Prepare response
        const response = {
            is_success: true,
            user_id: user_id,
            email: "john_doe_17091999",
            roll_number: "ABCD123",
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: String(sum),
            concat_string: concatString
        };

        res.status(200).json(response);

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error occurred while processing the request."
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Server is running successfully',
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        is_success: false,
        error: "Endpoint not found. Use POST /bfhl to process arrays."
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
        is_success: false,
        error: "An unexpected error occurred."
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
    console.log(`Health check: http://localhost:${PORT}/health`);
});

module.exports = app; 