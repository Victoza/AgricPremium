import React from 'react'

const ChatMessage = ({message,sender}) => {
  const isUser = sender === "user";

  return (
    <div className={`flex mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${isUser ? "bg-green-600 text-white rounded-br-sm" : "bg-gray-100 text-gray-800 rounded-bl-sm"}`}>
        {message}
      </div>
    </div>
  )
}

export default ChatMessage