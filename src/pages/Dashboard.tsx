import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { AlertCircle, Send, User, Phone } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);

  // Your ngrok backend base URL
  const BASE_URL = "https://unfair-lloyd-faithlessly.ngrok-free.dev";

  // Fetch messages from backend
  const fetchMessages = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/whatsapp/messages`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      // Handle non-JSON responses (HTML error pages)
      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text();
        console.error("❌ Unexpected response (not JSON):", text);
        throw new Error("Server did not return valid JSON");
      }

      const data = await res.json();
      setMessages(data.reverse());
      setLoading(false);
    } catch (err) {
      console.error("Error fetching messages:", err);
      toast.error("Failed to fetch messages ❌");
      setLoading(false);
    }
  };

  // ✅ Auto-refresh messages every 5 seconds
  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  // ✅ Extract unique patients
  const uniquePatients = Array.from(
    new Map(
      messages.map((msg) => [
        msg.from,
        { phone: msg.from, name: msg.from.replace("whatsapp:", "") },
      ])
    ).values()
  );

  // ✅ Messages for selected patient
  const patientMessages = selectedPatient
    ? messages.filter((m) => m.from === selectedPatient.phone)
    : [];

  // ✅ Send reply to patient
  const handleSendReply = async () => {
    if (!replyMessage.trim() || !selectedPatient) return;

    setSending(true);
    try {
      const res = await fetch(`${BASE_URL}/api/whatsapp/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: replyMessage,
          to: selectedPatient.phone.replace("whatsapp:", ""),
        }),
      });

      if (res.ok) {
        toast.success("Message sent to patient ✅");
        setReplyMessage("");
      } else {
        const errText = await res.text();
        toast.error("Failed to send ❌: " + errText);
      }
    } catch (err) {
      toast.error("Error sending message: " + err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="h-screen flex flex-col">
        <div className="border-b bg-card p-6">
          <h1 className="text-2xl font-bold">Patient Conversations</h1>
          <p className="text-muted-foreground">
            View and respond to WhatsApp messages from patients.
          </p>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar - Patient List */}
          <div className="w-80 border-r bg-card">
            <div className="p-4 border-b">
              <h2 className="font-semibold text-lg">Active Patients</h2>
              <p className="text-sm text-muted-foreground">
                {uniquePatients.length} conversations
              </p>
            </div>

            <ScrollArea className="h-[calc(100vh-12rem)]">
              <div className="p-2 space-y-2">
                {loading ? (
                  <p className="text-center text-gray-500 mt-10">Loading...</p>
                ) : uniquePatients.length === 0 ? (
                  <p className="text-center text-gray-500 mt-10">
                    No messages yet
                  </p>
                ) : (
                  uniquePatients.map((patient, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedPatient(patient)}
                      className={cn(
                        "w-full p-4 rounded-lg text-left transition-colors",
                        selectedPatient?.phone === patient.phone
                          ? "bg-primary/10 border-2 border-primary"
                          : "bg-muted/50 hover:bg-muted border-2 border-transparent"
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold">
                              {patient.name || "Unknown"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {patient.phone}
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline">Chat</Badge>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Area */}
          {selectedPatient ? (
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="p-6 border-b bg-card flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">{selectedPatient.name}</h2>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {selectedPatient.phone}
                    </span>
                  </div>
                </div>
              </div>

              {/* Message List */}
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-4 max-w-4xl">
                  {patientMessages.length === 0 ? (
                    <p className="text-gray-500 text-center mt-10">
                      No messages yet with this patient
                    </p>
                  ) : (
                    patientMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          "flex",
                          msg.direction === "outbound-api"
                            ? "justify-end"
                            : "justify-start"
                        )}
                      >
                        <div
                          className={cn(
                            "max-w-[70%] rounded-lg p-4",
                            msg.direction === "outbound-api"
                              ? "bg-green-500 text-white"
                              : "bg-gray-100"
                          )}
                        >
                          <p className="text-sm">{msg.body}</p>
                          <p
                            className={cn(
                              "text-xs mt-2",
                              msg.direction === "outbound-api"
                                ? "text-white/70"
                                : "text-gray-500"
                            )}
                          >
                            {new Date(msg.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>

              {/* Reply Box */}
              <div className="p-6 border-t bg-card">
                <div className="space-y-3">
                  <Textarea
                    placeholder="Type your reply..."
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    rows={3}
                    className="resize-none"
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      Replies are sent via WhatsApp.
                    </p>
                    <Button
                      onClick={handleSendReply}
                      disabled={!replyMessage.trim() || sending}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      {sending ? "Sending..." : "Send"}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-muted/20">
              <div className="text-center text-muted-foreground">
                <User className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Select a patient to view conversation</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
