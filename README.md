**Random Cat Fact API: Personal Info & Feline Wisdom** 🐾

A lightweight Node.js Express.js API that combines personal developer information with delightful random cat facts. Perfect for demonstrating a simple backend service interaction with external APIs. 🚀

---

## Installation

To get this project up and running on your local machine, follow these simple steps:

1.  **Clone the Repository**
    Start by cloning the project repository to your local system:
    ```bash
    git clone git@github.com:AbdulrahmanLuqman/hngBeTask-randomCatFact.git
    cd randomcat
    ```

2.  **Install Dependencies**
    Once you're in the project directory, install all necessary Node.js dependencies:
    ```bash
    npm install
    ```

3.  **Run the Server**
    Start the Express.js server:
    ```bash
    node index.js
    ```
    Alternatively, you can configure a `start` script in your `package.json` for a more conventional approach.

## Usage

After successfully installing and running the server, the API will be accessible on your specified port (defaulting to `3000`).

To interact with the API:

1.  **Access the `/me` Endpoint**
    Open your web browser or use a tool like `curl` or Postman to send a `GET` request to:
    `http://localhost:3000/me`

2.  **Example with `curl`**
    ```bash
    curl http://localhost:3000/me
    ```
    This will return a JSON object containing personalized developer information and a random cat fact.

## Features

*   ✨ **Random Cat Facts**: Integrates seamlessly with the `catfact.ninja` API to provide unique and interesting feline facts with every request.
*   👤 **Personalized Developer Info**: Delivers static developer details (email, name, stack) alongside dynamic content, making it suitable for personal portfolios or demo purposes.
*   🛣️ **RESTful Endpoint**: Exposes a single, intuitive `GET /me` endpoint for easy consumption.
*   ⚡ **Node.js & Express.js**: Built on a modern and high-performance stack, ensuring a responsive and scalable backend service.
*   🛡️ **Basic Error Handling**: Includes robust error handling for external API calls, providing informative responses in case of failures.

## Technologies Used

| Technology    | Description                                   | Link                                            |
| :------------ | :-------------------------------------------- | :---------------------------------------------- |
| **Node.js**   | JavaScript runtime for server-side development | [nodejs.org](https://nodejs.org/)               |
| **Express.js** | Fast, unopinionated, minimalist web framework | [expressjs.com](https://expressjs.com/)         |
| **Axios**     | Promise-based HTTP client for the browser and node.js | [axios-http.com](https://axios-http.com/)       |

---

# Random Cat Fact API

## Overview
A straightforward Node.js Express.js backend service designed to serve personalized developer information combined with dynamic cat facts fetched from an external API.

## Features
- `Express.js`: High-performance web framework for robust API development.
- `Axios`: Promise-based HTTP client for external API integration (`catfact.ninja`).

## Getting Started
### Installation
1. Clone the repository:
   ```bash
   git clone git@github.com:AbdulrahmanLuqman/hngBeTask-randomCatFact.git
   cd randomcat
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node index.js
   ```

### Environment Variables
| Variable | Description                                    | Example    |
| :------- | :--------------------------------------------- | :--------- |
| `PORT`   | The port number on which the server will run. | `PORT=3000` |

## API Documentation
### Base URL
`http://localhost:3000` (or your deployed server's base URL)

### Endpoints
#### GET /me
Retrieves personalized developer information along with a random cat fact.

**Request**:
This endpoint does not require any request payload.

**Response**:
```json
{
  "status": "success",
  "user": {
    "email": "luqmanola60@gmail.com",
    "name": "Luqman Abdulrahman",
    "stack": "Nodejs"
  },
  "timestamp": "2023-10-27T10:00:00.000Z",
  "fact": "Cats have a unique 'purr-motor' located near their vocal cords."
}
```

**Errors**:
- `500 Internal Server Error`: Failed to fetch cat fact from the external API or an unexpected server error occurred.
  ```json
  {
    "status": "error",
    "message": "Failed to fetch"
  }
  ```

---

## Contributing

We welcome contributions to enhance this project! If you'd like to contribute, please follow these guidelines:

*   🐛 **Bug Reports**: If you find a bug, please open an issue describing the problem and steps to reproduce it.
*   💡 **Feature Requests**: Have an idea for a new feature? Open an issue to discuss it.
*   🔧 **Pull Requests**:
    *   Fork the repository.
    *   Create a new branch for your feature or bug fix.
    *   Make your changes and ensure the code adheres to the existing style.
    *   Submit a pull request with a clear description of your changes.

## License

This project is licensed under the ISC License.

## Author Info

**Luqman Abdulrahman**
*   **Email**: luqmanola60@gmail.com
*   **Stack**: Nodejs
*   **LinkedIn**: [Your_LinkedIn_Profile](https://linkedin.com/in/your_username)
*   **Twitter**: [@your_twitter_handle](https://twitter.com/your_username)

---

## Badges

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-blue)](https://expressjs.com/)
[![Axios](https://img.shields.io/badge/Axios-1.x-purple)](https://axios-http.com/)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen)](https://github.com/your-username/randomcat/actions)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)