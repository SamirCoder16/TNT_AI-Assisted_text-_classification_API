# AI-Assisted Text Classification API

## Overview

This project is a REST API that classifies customer-support text into different categories using Google's Gemini API.

The API takes a text input and returns its predicted category, confidence score, and a short explanation.

The classification is divided into four categories:

- **Complaint:** When a user reports a problem, delay, or requests a refund.
- **Query:** When a user asks a question or needs information.
- **Feedback:** When a user shares feedback, appreciation, or suggestions.
- **Other:** For greetings, spam, or unrelated text.

## Tech Stack

- Node.js
- Express.js
- Google Gemini API
- express-validator
- dotenv

## Project Structure

```text
src/
├── configs/
│   └── ai.config.js
│
├── controllers/
│   └── classify.controller.js
│
├── middlewares/
│   ├── validate.middleware.js
│   └── error.middleware.js
│
├── routes/
│   └── classify.routes.js
│
├── services/
│   └── ai.service.js
│
├── utils/
│   └── confidence.util.js
│
├── app.js
└── server.js

Postman_Collection.json
.env.example
package.json
```

## Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Move into the project directory

```bash
cd INT_assesment_1
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=4000
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_model
```

Replace the API key and model with your own configuration.

### 5. Start the server

```bash
npm run dev
```

The server will start at:

```text
http://localhost:4000
```

## API Endpoint

### Classify Text

**Endpoint:**

```http
POST /api/v1/classify
```

**Request Body:**

```json
{
  "text": "My order is delayed by 5 days and I want a refund."
}
```

**Successful Response:**

```json
{
  "success": true,
  "data": {
    "input": "My order is delayed by 5 days and I want a refund.",
    "category": "Complaint",
    "confidence": 0.99,
    "confidenceSource": "ai_model",
    "reasoning": "The user reports an order delay and explicitly requests a refund."
  }
}
```

*Note: The confidence score and reasoning are generated dynamically by the AI model.*

## Validation

The API validates incoming text before sending it to the AI service.

Some validation checks include:

- Text field must be present.
- Text must be a string.
- Empty text is not allowed.
- Text length must be between 3 and 5000 characters.

Invalid requests return a `400 Bad Request` response.

## Error Handling

The project includes centralized error handling for API errors.

It also handles errors returned by the Gemini API. Temporary provider errors such as `429` and `503` are retried before returning a failure response.

## Confidence Score

The API returns a confidence score with each classification.

- `ai_model`: Confidence returned by the Gemini model.
- `custom_fallback`: Confidence calculated using local keyword-based fallback logic when the model's confidence value is invalid.

## Testing with Postman

A Postman collection is included in the project:

```text
Postman_Collection.json
```

To test the API:

1. Open Postman.
2. Import `Postman_Collection.json`.
3. Start the local server.
4. Execute the requests from the collection.

The collection contains two groups of requests:

**Classification Tests**
- Classify Complaint
- Classify Query
- Classify Feedback
- Classify Other

**Validation Tests**
- Empty Text
- Missing Text
- Invalid Text Type

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Port on which the server runs |
| GEMINI_API_KEY | Google Gemini API key |
| GEMINI_MODEL | Gemini model name |

## Future Improvements

- Add automated tests for API endpoints.
- Improve fallback classification logic.
- Add request rate limiting.
- Improve AI response validation.
