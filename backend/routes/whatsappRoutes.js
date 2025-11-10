import express from "express";
import twilio from "twilio";
import fs from "fs";

const router = express.Router();
const { TWILIO_SID, TWILIO_AUTH_TOKEN } = process.env;
const twilioClient = twilio(TWILIO_SID, TWILIO_AUTH_TOKEN);

const messagesFile = "messages.json";

// Helper function to save message safely
const saveMessage = (msg) => {
  try {
    let existing = [];
    if (fs.existsSync(messagesFile)) {
      existing = JSON.parse(fs.readFileSync(messagesFile));
    }
    existing.push(msg);
    fs.writeFileSync(messagesFile, JSON.stringify(existing, null, 2));
  } catch (error) {
    console.error("❌ Failed to save message:", error);
  }
};

// Twilio webhook to receive incoming messages
router.post("/webhook", express.urlencoded({ extended: false }), (req, res) => {
  const { Body, From } = req.body;

  if (!Body || !From) {
    return res.status(400).send("Invalid request");
  }

  const messageData = {
    from: From,
    body: Body,
    timestamp: new Date().toISOString(),
  };

  console.log("New incoming message:", messageData);
  saveMessage(messageData);

  res.set("Content-Type", "text/xml");
  res.send("<Response></Response>");
});

// Dashboard endpoint: fetch all stored messages
router.get("/messages", (req, res) => {
  try {
    if (fs.existsSync(messagesFile)) {
      const messages = JSON.parse(fs.readFileSync(messagesFile));
      res.json(messages);
    } else {
      res.json([]);
    }
  } catch (error) {
    console.error("❌ Failed to read messages:", error);
    res.status(500).json({ error: "Failed to load messages" });
  }
});

export default router;
