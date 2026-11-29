
export default async function handler(req, res) {
  // 1. Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    // 2. Get the user's message
    const { messages } = req.body;
    console.log("Received messages:", messages);

    // 3. Send the request to Groq
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.mode==='dev' ? process.env.VITE_GROQ_API_KEY : process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages,
          temperature: 0.7,
        }),
      }
    );

    // 4. Get Groq's response
    const data = await response.json();

    // 5. Handle errors from Groq
    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Groq API request failed",
      });
    }

    // 6. Return the AI response
    return res.status(200).json({
      reply: data.choices[0].message.content,
    });

  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong on the server",
    });
  }
}
