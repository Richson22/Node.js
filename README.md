# Node.js Learning Sandbox

A collection of beginner Node.js scripts covering core concepts — HTTP servers, file I/O, email sending, and password generation.

## Scripts

| File | Description |
|------|-------------|
| `hello-world.js` | Basic JavaScript execution in Node.js |
| `server.js` | Simple HTTP server using the built-in `http` module |
| `file-system.js` | File read/write using the built-in `fs` module |
| `password-generator.js` | Random password generator using `generate-password` |
| `email-sender.js` | Send emails via Gmail using `nodemailer` |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v14 or higher
- npm (comes with Node.js)

### Installation

```bash
npm install
```

## Usage

### Start the HTTP server

```bash
npm start
# or
node server.js
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Run individual scripts

```bash
node hello-world.js
node file-system.js
node password-generator.js
node email-sender.js
```

### Email sender setup

Before running `email-sender.js`, update the credentials in the file:

```js
auth: {
  user: "YOUR_EMAIL@gmail.com",
  pass: "YOUR_APP_PASSWORD",   // Use a Gmail App Password, not your account password
}
```

> **Note:** Generate a Gmail App Password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords). Never commit real credentials to version control.

## Dependencies

| Package | Purpose |
|---------|---------|
| [`nodemailer`](https://nodemailer.com/) | Send emails from Node.js |
| [`generate-password`](https://www.npmjs.com/package/generate-password) | Generate secure random passwords |
