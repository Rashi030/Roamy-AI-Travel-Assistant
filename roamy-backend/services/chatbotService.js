const axios = require('axios');

class ChatbotService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY || 'your-openai-api-key';
    this.baseURL = 'https://api.openai.com/v1/chat/completions';
  }

  async generateTravelSuggestions(userInput) {
    try {
      const { destination, budget, interests, travelType, duration } = userInput;
      
      const prompt = `
        You are a professional travel assistant. Help plan a trip with the following details:
        - Destination: ${destination}
        - Budget: $${budget}
        - Interests: ${interests.join(', ')}
        - Travel Type: ${travelType}
        - Duration: ${duration} days
        
        Provide:
        1. Top 5 attractions to visit
        2. Recommended accommodations (budget-friendly)
        3. Local transportation options
        4. Must-try local foods
        5. Cultural tips and etiquette
        6. Weather expectations
        7. Safety tips
        8. Hidden gems or off-the-beaten-path locations
        
        Format your response as a structured JSON object.
      `;

      const response = await axios.post(this.baseURL, {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful travel assistant that provides detailed, practical travel advice.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return {
        success: true,
        suggestions: response.data.choices[0].message.content
      };
    } catch (error) {
      console.error('Chatbot service error:', error);
      return {
        success: false,
        message: 'Unable to generate travel suggestions at the moment'
      };
    }
  }

  async getWeatherInfo(location) {
    try {
      const weatherAPIKey = process.env.WEATHER_API_KEY || 'your-weather-api-key';
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${weatherAPIKey}&units=metric`
      );
      
      return {
        success: true,
        weather: {
          temperature: response.data.main.temp,
          description: response.data.weather[0].description,
          humidity: response.data.main.humidity,
          windSpeed: response.data.wind.speed,
          icon: response.data.weather[0].icon
        }
      };
    } catch (error) {
      console.error('Weather API error:', error);
      return {
        success: false,
        message: 'Weather information not available'
      };
    }
  }

  async getLocalRecommendations(location, category) {
    try {
      // This would integrate with Google Places API or similar
      const recommendations = {
        restaurants: [
          'Local street food markets',
          'Traditional family restaurants',
          'Popular cafes and bistros'
        ],
        attractions: [
          'Historical landmarks',
          'Museums and galleries',
          'Parks and nature spots'
        ],
        activities: [
          'Walking tours',
          'Cultural experiences',
          'Adventure activities'
        ]
      };

      return {
        success: true,
        recommendations: recommendations[category] || []
      };
    } catch (error) {
      console.error('Recommendations error:', error);
      return {
        success: false,
        message: 'Unable to fetch recommendations'
      };
    }
  }
}

module.exports = new ChatbotService();







