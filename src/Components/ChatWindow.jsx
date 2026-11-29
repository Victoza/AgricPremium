
import { useState } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";

import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    {
      message: "Hello! I'm Rokobot AI. How can I help you today?",
      sender: "assistant"
    }
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Assistant's identity and behaviour
  const systemPrompt = {
    role: "system",
    content: `
      You are Rokobot AI, a friendly and intelligent AI assistant.

      Your responsibilities:
      - Answer questions clearly and accurately.
      - Explain difficult concepts in simple language.
      - Be polite, friendly and conversational.
      - Break complicated topics into smaller steps.
      - If you don't know an answer, admit it rather than making things up.

      Your communication style:
      - Use simple English.
      - Avoid unnecessarily complicated explanations.
      - Use relatable examples where they help understanding.
      - Keep responses relevant to the user's questions.
      - Use bullet points when necessary.
      -  Always respond in plain text.
      -  Do not use Markdown formatting.
      -  Do not use asterisks for bold or italics.
      -  Do not use # for headings.
      -  Do not use Markdown bullet points.
      -  Do not use Markdown code blocks.

    Write responses in natural, conversational paragraphs.
    Use simple line breaks when necessary.
    `
  };

  // Handle messages sent by the user
  async function handleSend(text) {
    const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

    if (!API_KEY) {
      setError("Groq API key is missing. Check your .env.local file.");
      return;
    }

    const newMessage = {
      message: text,
      sender: "user"
    };

    const updatedMessages = [...messages, newMessage];

    setMessages(updatedMessages);
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_KEY}`
          },
          body: JSON.stringify({
            model: "qwen/qwen3.8-27b",
            messages: [
              systemPrompt,
              ...updatedMessages.map((msg) => ({
                role: msg.sender === "assistant" ? "assistant" : "user",
                content: msg.message
              }))
            ]
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error?.message || "Something went wrong with Groq."
        );
      }

      const aiMessage = {
        message: data.choices[0].message.content,
        sender: "assistant"
      };

      setMessages((previousMessages) => [
        ...previousMessages,
        aiMessage
      ]);

    } catch (error) {
      setError(error.message);
      console.error("Groq API Error:", error);

    } finally {
      setIsLoading(false);
    }
  }

  // Portal destination
  const modalRoot = document.getElementById("modal-root");

  if (!modalRoot) {
    console.error("modal-root was not found in index.html");
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">

      {/* Actual chatbot window */}
      <div className="relative w-full max-w-3xl h-[80vh] min-h-[450px] max-h-[620px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">

        {/* Chatbot Header */}
        <header className="relative bg-gradient-to-r from-green-600 to-green-800 text-white text-center p-5">

          <h1 className="text-xl font-bold">
            Rokobot AI
          </h1>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-white/20 transition cursor-pointer"
            aria-label="Close chatbot"
          >
            <IoClose size={22} />
          </button>

        </header>

        {/* Chat Messages Area */}
        <div className="flex-1 p-5 overflow-y-auto">

          {messages.map((msg, index) => (
            <ChatMessage
              key={index}
              message={msg.message}
              sender={msg.sender}
            />
          ))}

          {isLoading && (
            <p className="text-sm text-gray-500 mb-4">
              Rokobot AI is thinking...
            </p>
          )}

          {error && (
            <p className="text-sm text-red-500 mb-4">
              {error}
            </p>
          )}

        </div>

        {/* Message Input */}
        <ChatInput
          onSend={handleSend}
          isLoading={isLoading}
        />

      </div>
    </div>,
    modalRoot
  );
}

export default ChatWindow;
