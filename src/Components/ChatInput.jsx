import { useState } from "react";

function ChatInput({onSend}) {
  const[message, setMessage] = useState('')

  function handleChange(e){
    setMessage(e.target.value);
  }
  function handleSubmit(e){
    e.preventDefault();

    if(message.trim() === '') {
      return;
    }
    onSend(message);

    setMessage("")
  }
  return (
    <div className="p-4 border-t border-gray-200 bg-white">

      <form onSubmit={handleSubmit} className="flex items-center gap-3">

        <input
          value={message}
          onChange={handleChange}
          type="text"
          placeholder="Type your message..."
          className="flex-1 min-w-0 border border-gray-300 rounded-full px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
        />

        <button
          type="button"
          className="bg-gradient-to-r from-green-500 to-green-600 text-white px-7 py-3 cursor-pointer rounded-full text-sm font-semibold hover:opacity-90 transition"
        >
          Send
        </button>

      </form>

    </div>
  );
}

export default ChatInput;
