const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

router.post('/', (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address.' });
  }

  // Log the contact message
  const logEntry = {
    timestamp: new Date().toISOString(),
    name,
    email,
    message,
  };

  console.log('\n📬 New Contact Form Submission:');
  console.log(JSON.stringify(logEntry, null, 2));

  // Optionally write to a log file
  const logPath = path.join(__dirname, '../contacts.log');
  const logLine = `[${logEntry.timestamp}] From: ${name} <${email}> | Message: ${message}\n`;
  fs.appendFile(logPath, logLine, (err) => {
    if (err) console.error('Error writing contact log:', err);
  });

  res.status(200).json({
    success: true,
    message: `Thank you, ${name}! Your message has been received. I'll get back to you soon.`,
  });
});

module.exports = router;
