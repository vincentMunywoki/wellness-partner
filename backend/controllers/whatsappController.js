import twilio from 'twilio';
import dotenv from 'dotenv';
dotenv.config();

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Send message from doctor to patient
export const sendMessage = async (req, res) => {
  try {
    const { to, message } = req.body;

    const response = await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${to}`,
      body: message,
    });

    res.status(200).json({ success: true, sid: response.sid });
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    res.status(500).json({ success: false, error });
  }
};

// Receive messages from patient (Twilio webhook)
export const receiveMessage = async (req, res) => {
  const incoming = req.body;
  console.log('Incoming WhatsApp message:', incoming.Body);

  // Example: you could emit this to the frontend using WebSocket or store in DB
  res.status(200).send('Message received');
};
