# Bajaj REST API

A Node.js REST API that processes arrays and returns categorized data including even/odd numbers, alphabets, special characters, and more.

## Features

- **POST /bfhl**: Main endpoint for processing arrays
- **GET /health**: Health check endpoint
- Comprehensive error handling
- Input validation
- CORS enabled
- Security headers with Helmet

## API Endpoint

### POST /bfhl

Processes an array and returns categorized data.

**Request Body:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## Response Fields

1. **is_success**: Boolean indicating operation status
2. **user_id**: Generated in format `{full_name_ddmmyyyy}` (lowercase)
3. **email**: User email address
4. **roll_number**: College roll number
5. **odd_numbers**: Array of odd numbers from input
6. **even_numbers**: Array of even numbers from input
7. **alphabets**: Array of alphabets converted to uppercase
8. **special_characters**: Array of special characters
9. **sum**: Sum of all numbers (returned as string)
10. **concat_string**: Concatenated alphabets in reverse order with alternating caps

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 3000 by default. You can change this by setting the `PORT` environment variable.

## Testing

You can test the API using curl, Postman, or any HTTP client:

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

## Error Handling

The API includes comprehensive error handling:
- Input validation errors (400)
- Internal server errors (500)
- Not found errors (404)
- All errors return `is_success: false` with appropriate error messages

## Dependencies

- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **helmet**: Security headers
- **nodemon**: Development server (dev dependency)

## License

MIT 