import { useState } from "react";
import axios from "axios";

export default function WhatsAppForm() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");

  const sendMessage = async () => {
    await axios.post("http://localhost:5000/api/whatsapp/send", {
      to: number,
      message,
    });
    alert("✅ Message sent!");
  };

  return (
    <div className="p-4 border rounded-md w-96 mx-auto mt-10">
      <h2 className="text-xl font-bold mb-3">Send WhatsApp Message</h2>
      <input
        type="text"
        placeholder="Recipient (e.g., +2547XXXXXXX)"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        className="border w-full p-2 mb-2 rounded"
      />
      <textarea
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border w-full p-2 mb-2 rounded"
      />
      <button
        onClick={sendMessage}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Send
      </button>
    </div>
  );
}
