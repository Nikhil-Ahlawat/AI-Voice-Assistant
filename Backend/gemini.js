import axios from "axios";

const geminiResponse = async (prompt) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL;

    const result = await axios.post(apiUrl, {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    });

    return result.data;
  } catch (error) {
    console.error(
      error.response?.data || error.message
    );
    throw error;
  }
};

export default geminiResponse;