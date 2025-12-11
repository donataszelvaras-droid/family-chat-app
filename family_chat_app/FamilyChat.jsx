import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Share2, Smile, ThumbsUp } from "lucide-react";

// PWA install prompt handler added
export default function FamilyChat() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [contacts] = useState([
    { name: "Mum", avatar: "https://i.pravatar.cc/100?img=1" },
    { name: "Dad", avatar: "https://i.pravatar.cc/100?img=2" },
    { name: "Sister", avatar: "https://i.pravatar.cc/100?img=3" },
    { name: "Brother", avatar: "https://i.pravatar.cc/100?img=4" }
  ]);
  const [selectedContacts, setSelectedContacts] = useState([]);

  const toggleContact = (name) => {
    setSelectedContacts((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages([
      ...messages,
      {
        text: newMessage,
        time: new Date().toLocaleTimeString(),
        avatar: "https://i.pravatar.cc/100?img=5",
        reactions: []
      }
    ]);
    setNewMessage("");
  };

  const addReaction = (index, reaction) => {
    const updated = [...messages];
    updated[index].reactions.push(reaction);
    setMessages(updated);
  };

  const shareChat = () => {
    navigator.clipboard.writeText("https://family-chat-app.example.com/my-chat");
    alert("Chat link copied to clipboard!");
  };

  // Listen for install prompt
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    setDeferredPrompt(e);
  });

  const installApp = () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-pink-200 to-yellow-200 p-4 flex flex-col items-center">
      <Card className="w-full max-w-md shadow-2xl rounded-3xl bg-white/70 backdrop-blur-lg">
        <CardContent className="p-4">
          <div className="flex justify-between items-center mb-4">
            <Button onClick={installApp} className="bg-blue-600 text-white rounded-xl mr-2">
              Install App
            </Button>
            <h1 className="text-3xl font-bold text-purple-700">Family Chat</h1>
            <Button size="icon" variant="ghost" onClick={shareChat}>
              <Share2 />
            </Button>
          </div>

          {/* CONTACT SELECTOR */}
          <div className="mb-4">
            <h2 className="font-semibold mb-2">Select Family Members:</h2>
            <div className="grid grid-cols-4 gap-3">
              {contacts.map((c) => (
                <div
                  key={c.name}
                  onClick={() => toggleContact(c.name)}
                  className={`flex flex-col items-center p-2 rounded-xl cursor-pointer shadow ${
                    selectedContacts.includes(c.name)
                      ? "bg-green-200"
                      : "bg-gray-100"
                  }`}
                >
                  <Avatar>
                    <AvatarImage src={c.avatar} />
                    <AvatarFallback>{c.name[0]}</AvatarFallback>
                  </Avatar>
                  <p className="text-xs mt-1">{c.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* MESSAGES */}
          <div className="h-72 overflow-y-auto bg-white p-3 rounded-xl shadow-inner mb-4 flex flex-col gap-3">
            {messages.length === 0 && (
              <p className="text-gray-400 text-center">No messages yet...</p>
            )}

            {messages.map((msg, index) => (
              <div key={index} className="bg-purple-100 p-3 rounded-xl shadow flex gap-3 items-start">
                <Avatar>
                  <AvatarImage src={msg.avatar} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium">{msg.text}</p>
                  <span className="text-xs text-gray-500">{msg.time}</span>
                  <div className="flex gap-2 mt-1">
                    <Button size="icon" variant="ghost" onClick={() => addReaction(index, "👍")}>
                      <ThumbsUp className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => addReaction(index, "😊")}>
                      <Smile className="w-4 h-4" />
                    </Button>
                  </div>
                  {msg.reactions.length > 0 && (
                    <div className="flex gap-1 mt-1">
                      {msg.reactions.map((r, i) => (
                        <span key={i} className="text-lg">{r}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* INPUT AREA */}
          <div className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="rounded-2xl bg-purple-50 border-purple-300"
            />
            <Button onClick={sendMessage} className="rounded-2xl bg-purple-600 text-white">
              Send
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
