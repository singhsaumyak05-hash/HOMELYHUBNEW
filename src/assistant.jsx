
import React, { useState } from "react";
import { MessageCircle, X, Send, Sparkles, Bot } from "lucide-react";

export default function Assistant({ properties = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! 👋 Welcome to HomelyHub. I'm your stay assistant. Tell me where you'd like to stay, your budget, or how many guests are travelling!"
    }
  ]);

  const replyToUser = (text) => {
    const input = text.toLowerCase();
    let reply = "";

    const budgetMatch = input.match(/(?:under|below|budget of|₹)\s*₹?\s*(\d+)/);
    const budget = budgetMatch ? Number(budgetMatch[1]) : null;

    const guestMatch = input.match(/(\d+)\s*(?:guests?|people|persons?)/);
    const guests = guestMatch ? Number(guestMatch[1]) : null;

    const city = ["noida", "gurugram", "delhi", "jaipur", "pune", "goa", "manali", "bengaluru"]
      .find(place => input.includes(place));

    if (input.includes("hello") || input.includes("hi") || input.includes("hey")) {
      reply = "Hello! 😊 I'm happy to help you find your perfect stay. Which city are you planning to visit?";
    } else if (
      input.includes("recommend") ||
      input.includes("suggest") ||
      input.includes("stay") ||
      input.includes("hotel") ||
      city ||
      budget ||
      guests
    ) {
      let matches = properties.filter(property => {
        const location = `${property.city || ""} ${property.location || ""}`.toLowerCase();
        const price = Number(property.price || property.pricePerNight || 0);
        const capacity = Number(property.guests || 0);

        return (!city || location.includes(city)) &&
          (!budget || price <= budget) &&
          (!guests || !capacity || capacity >= guests);
      });

      if (!matches.length) {
        reply = "I couldn't find an exact match for those preferences. Try another city or a higher budget. 😊";
      } else {
        reply = "✨ Here are some stays you might like:\n\n" +
          matches.slice(0, 3).map((p, i) =>
            `${i + 1}. ${p.title}\n📍 ${p.city || p.location || "Location available"}\n💰 ₹${p.price || p.pricePerNight || "Ask for price"} per night`
          ).join("\n\n");
      }
    } else if (input.includes("book") || input.includes("booking")) {
      reply = "You can explore a property, select your dates and guests, and use the booking option on its details page. 🏡";
    } else if (input.includes("thank")) {
      reply = "You're very welcome! ❤️ Happy to help you find your next stay.";
    } else {
      reply = "I'd love to help! Tell me your destination, budget per night, or number of guests. For example: 'Find a stay in Noida under 3000 for 2 guests.'";
    }

    return reply;
  };

  const sendMessage = () => {
    const text = message.trim();
    if (!text) return;

    setMessages(prev => [...prev, { role: "user", text }]);
    setMessage("");

    const reply = replyToUser(text);

    setTimeout(() => {
      setMessages(prev => [...prev, { role: "bot", text: reply }]);
    }, 400);
  };

  return (
    <>
      {isOpen && (
        <div className="hh-ai-window">
          <div className="hh-ai-header">
            <div className="hh-ai-avatar"><Sparkles size={21} /></div>
            <div>
              <strong>HomelyHub Assistant</strong>
              <small>Here to help you find your stay</small>
            </div>
            <button onClick={() => setIsOpen(false)} aria-label="Close chat">
              <X size={20} />
            </button>
          </div>

          <div className="hh-ai-messages">
            {messages.map((item, index) => (
              <div key={index} className={`hh-ai-message ${item.role}`}>
                {item.role === "bot" && <Bot size={16} />}
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          <div className="hh-ai-input">
            <input
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Ask me anything..."
            />
            <button onClick={sendMessage} aria-label="Send message">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      <button
        className="hh-ai-floating"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open HomelyHub assistant"
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
      </button>
    </>
  );
}
