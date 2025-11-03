import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSparkles, HiX, HiPaperAirplane, HiChat } from 'react-icons/hi';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your Assistant. I can help you with travel planning, games, expense tracking, and much more! 🎮🌍 What would you like to do?',
      timestamp: new Date()
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationContext, setConversationContext] = useState({
    destination: null,
    travelStyle: null,
    budget: null,
    duration: null,
    groupSize: null,
    interests: []
  });
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Enhanced AI Response Generator
  const generateAIResponse = (userMessage, context) => {
    const message = userMessage.toLowerCase();
    
    // Extract destination information
    const destinations = {
      'mahabaleshwar': {
        name: 'Mahabaleshwar',
        type: 'hill station',
        state: 'Maharashtra',
        bestTime: 'October to June',
        highlights: ['Pratapgad Fort', 'Venna Lake', 'Mapro Garden', 'Elephant\'s Head Point', 'Arthur\'s Seat'],
        activities: ['Strawberry picking', 'Boating', 'Trekking', 'Photography', 'Local market shopping'],
        cuisine: ['Strawberries', 'Mulshi', 'Local Maharashtrian food', 'Mapro products'],
        budget: '₹3000-8000 per person for 2-3 days'
      },
      'goa': {
        name: 'Goa',
        type: 'beach destination',
        state: 'Goa',
        bestTime: 'November to March',
        highlights: ['Calangute Beach', 'Baga Beach', 'Fort Aguada', 'Dudhsagar Falls', 'Old Goa Churches'],
        activities: ['Beach hopping', 'Water sports', 'Nightlife', 'Casino', 'Spice plantation tours'],
        cuisine: ['Fish curry', 'Bebinca', 'Feni', 'Prawn balchao', 'Goan vindaloo'],
        budget: '₹5000-15000 per person for 3-5 days'
      },
      'kerala': {
        name: 'Kerala',
        type: 'backwaters and nature',
        state: 'Kerala',
        bestTime: 'October to March',
        highlights: ['Alleppey Backwaters', 'Munnar Tea Gardens', 'Kochi Fort', 'Wayanad Wildlife', 'Kovalam Beach'],
        activities: ['Houseboat cruise', 'Tea plantation tour', 'Ayurvedic spa', 'Wildlife safari', 'Kathakali show'],
        cuisine: ['Appam', 'Fish curry', 'Kerala sadya', 'Toddy', 'Banana chips'],
        budget: '₹4000-12000 per person for 4-6 days'
      },
      'rajasthan': {
        name: 'Rajasthan',
        type: 'royal heritage',
        state: 'Rajasthan',
        bestTime: 'October to March',
        highlights: ['Jaipur City Palace', 'Jodhpur Mehrangarh', 'Udaipur Lake Palace', 'Jaisalmer Desert', 'Pushkar Camel Fair', 'Ranthambore National Park', 'Jantar Mantar'],
        activities: ['Desert safari', 'Palace tours', 'Camel riding', 'Cultural shows', 'Shopping for handicrafts', 'Tiger safari', 'Hot air balloon'],
        cuisine: ['Dal baati churma', 'Laal maas', 'Ghewar', 'Rajasthani thali', 'Kachori', 'Mawa kachori', 'Ker sangri'],
        budget: '₹6000-18000 per person for 5-7 days',
        tips: ['Book palace hotels for authentic experience', 'Bargain in local markets', 'Carry sunscreen and hats', 'Try traditional folk music']
      },
      'himachal': {
        name: 'Himachal Pradesh',
        type: 'hill station and adventure',
        state: 'Himachal Pradesh',
        bestTime: 'March to June, September to November',
        highlights: ['Shimla Mall Road', 'Manali Solang Valley', 'Dharamshala Dalai Lama Temple', 'Spiti Valley', 'Kasol Parvati Valley', 'Kullu Manikaran', 'Rohtang Pass'],
        activities: ['Trekking', 'River rafting', 'Skiing', 'Paragliding', 'Temple visits', 'Hot springs', 'Mountain biking'],
        cuisine: ['Siddu', 'Tudkiya bhat', 'Chana madra', 'Babru', 'Aktori', 'Chha gosht', 'Patande'],
        budget: '₹8000-20000 per person for 5-7 days',
        tips: ['Carry warm clothes', 'Book adventure activities in advance', 'Check weather conditions', 'Try local apple products']
      },
      'ladakh': {
        name: 'Ladakh',
        type: 'high altitude adventure',
        state: 'Ladakh',
        bestTime: 'May to September',
        highlights: ['Pangong Lake', 'Nubra Valley', 'Leh Palace', 'Hemis Monastery', 'Khardung La Pass', 'Tso Moriri Lake', 'Alchi Monastery'],
        activities: ['Monastery tours', 'Camel safari', 'Trekking', 'Mountain biking', 'Photography', 'Stargazing', 'River rafting'],
        cuisine: ['Thukpa', 'Momos', 'Churpe', 'Butter tea', 'Skyu', 'Chhang', 'Apa'],
        budget: '₹15000-35000 per person for 7-10 days',
        tips: ['Acclimatize for 2-3 days', 'Carry warm clothes', 'Book permits in advance', 'Stay hydrated']
      },
      'andaman': {
        name: 'Andaman & Nicobar',
        type: 'tropical islands',
        state: 'Andaman & Nicobar Islands',
        bestTime: 'October to May',
        highlights: ['Radhanagar Beach', 'Cellular Jail', 'Ross Island', 'Havelock Island', 'Neil Island', 'Baratang Island', 'Chidiya Tapu'],
        activities: ['Scuba diving', 'Snorkeling', 'Sea walking', 'Island hopping', 'Light and sound show', 'Trekking', 'Kayaking'],
        cuisine: ['Seafood', 'Coconut water', 'Local fish curry', 'Prawns', 'Crab', 'Lobster', 'Tropical fruits'],
        budget: '₹12000-25000 per person for 5-7 days',
        tips: ['Book water activities in advance', 'Carry waterproof bags', 'Check ferry timings', 'Try local seafood']
      }
    };

    // Detect destination
    let detectedDestination = null;
    for (const [key, dest] of Object.entries(destinations)) {
      if (message.includes(key)) {
        detectedDestination = dest;
        break;
      }
    }

    // Update context
    if (detectedDestination) {
      setConversationContext(prev => ({ ...prev, destination: detectedDestination.name }));
    }

    // Generate contextual responses
    if (message.includes('plan') && message.includes('trip')) {
      if (detectedDestination) {
        return `🎯 **Perfect! Let's plan your ${detectedDestination.name} trip!**

📍 **${detectedDestination.name}** (${detectedDestination.state})
🏔️ Type: ${detectedDestination.type}
📅 Best time: ${detectedDestination.bestTime}
💰 Budget: ${detectedDestination.budget}

**Top Attractions:**
${detectedDestination.highlights.map(h => `• ${h}`).join('\n')}

**Must-try Activities:**
${detectedDestination.activities.map(a => `• ${a}`).join('\n')}

**Local Cuisine:**
${detectedDestination.cuisine.map(c => `• ${c}`).join('\n')}

${detectedDestination.tips ? `**Pro Tips:**
${detectedDestination.tips.map(t => `• ${t}`).join('\n')}

` : ''}**Next Steps - Tell me:**
• How many days are you planning? 
• What's your budget range?
• Travel style: Adventure/Relaxation/Cultural?
• Group size: Solo/Couple/Family/Friends?
• Any specific interests or must-see places?`;
      } else {
        return `🗺️ **I'd love to help you plan your trip!**

To create the perfect itinerary, I need to know:
• **Destination**: Where would you like to go?
• **Duration**: How many days?
• **Budget**: What's your budget range?
• **Travel Style**: Adventure, Relaxation, or Cultural?
• **Group**: Solo, Couple, Family, or Friends?

Popular destinations I can help with:
• 🏔️ **Hill Stations**: Mahabaleshwar, Shimla, Manali
• 🏖️ **Beaches**: Goa, Kerala, Andaman
• 🏰 **Heritage**: Rajasthan, Agra, Delhi
• 🌿 **Nature**: Kerala, Himachal, Uttarakhand

What destination interests you most?`;
      }
    }

    if (message.includes('hi') || message.includes('hello') || message.includes('hey')) {
      return `👋 **Hello there!** 

I'm your Assistant! I can help you with:

🗺️ **Trip Planning** - Complete itineraries
🏨 **Accommodations** - Hotels & stays
🍽️ **Food & Dining** - Local cuisine recommendations
🎯 **Activities** - Things to do & see
💰 **Budget Planning** - Cost estimates
🚗 **Transportation** - Travel options
📅 **Best Time to Visit** - Weather & seasons

What kind of adventure are you planning? Just tell me your destination or ask me anything about travel! 🌍`;
    }

    if (message.includes('budget') || message.includes('cost') || message.includes('price') || message.includes('money')) {
      return `💰 **Smart Budget Planning!**

Here's a comprehensive breakdown for most destinations:

**🏨 Accommodation (40% of budget)**
• Budget: ₹500-1500/night (Hostels, guesthouses)
• Mid-range: ₹1500-4000/night (3-star hotels)
• Luxury: ₹4000+/night (5-star resorts)

**🍽️ Food & Dining (30% of budget)**
• Street food: ₹200-500/day (Local flavors)
• Restaurants: ₹500-1500/day (Regular dining)
• Fine dining: ₹1500+/day (Upscale restaurants)

**🎯 Activities & Sightseeing (20% of budget)**
• Entry fees: ₹100-500 per site
• Guided tours: ₹1000-3000 per activity
• Adventure sports: ₹2000-5000 per activity
• Local transport: ₹500-2000/day

**🛍️ Shopping & Miscellaneous (10% of budget)**
• Souvenirs: ₹500-2000
• Emergency fund: ₹1000-3000
• Tips & gratuities: ₹200-500

**💡 Money-Saving Tips:**
• Book accommodations 2-3 months in advance
• Try local street food for authentic experience
• Look for combo tickets for multiple attractions
• Travel during off-season for 20-30% savings
• Use public transport when possible
• Book activities online for discounts

**📊 Budget Categories:**
• Backpacker: ₹2000-5000/day
• Mid-range: ₹5000-10000/day
• Luxury: ₹10000+/day

What destination are you planning for? I can give you specific budget estimates!`;
    }

    if (message.includes('weather') || message.includes('season') || message.includes('time to visit')) {
      return `🌤️ **Best Time to Visit Guide**

**General Guidelines:**

🏔️ **Hill Stations** (Mahabaleshwar, Shimla, Manali)
• Best: March-June, September-November
• Avoid: July-August (monsoon), December-February (too cold)

🏖️ **Beach Destinations** (Goa, Kerala, Andaman)
• Best: November-March
• Avoid: June-September (monsoon)

🏰 **Heritage Cities** (Rajasthan, Delhi, Agra)
• Best: October-March
• Avoid: April-September (too hot)

🌿 **Wildlife & Nature** (National Parks)
• Best: October-April
• Peak season: November-February

**Weather Tips:**
• Check local festivals and events
• Book accommodations early during peak season
• Pack according to destination climate
• Consider shoulder season for fewer crowds

Which destination's weather are you curious about?`;
    }

    if (message.includes('food') || message.includes('cuisine') || message.includes('eat')) {
      return `🍽️ **Foodie's Paradise Guide!**

**Must-Try Regional Specialties:**

🏔️ **Hill Stations**
• Mahabaleshwar: Fresh strawberries, mulshi, local jams
• Shimla: Siddu, Madra, Chana Madra
• Manali: Trout fish, Patande, Siddu

🏖️ **Coastal Areas**
• Goa: Fish curry, Bebinca, Feni, Prawn balchao
• Kerala: Appam, Fish curry, Kerala sadya, Toddy
• Mumbai: Vada pav, Bhel puri, Pav bhaji

🏰 **Heritage Cities**
• Rajasthan: Dal baati churma, Laal maas, Ghewar
• Delhi: Chole bhature, Butter chicken, Paratha
• Lucknow: Biryani, Kebabs, Kulfi

**Food Tips:**
• Try street food for authentic flavors
• Ask locals for hidden gems
• Check food hygiene ratings
• Be adventurous but cautious with spicy food

What cuisine are you most excited to try?`;
    }

    if (message.includes('activities') || message.includes('things to do') || message.includes('attractions')) {
      return `🎯 **Adventure & Activities Guide**

**Popular Activities by Destination:**

🏔️ **Hill Stations**
• Trekking & hiking trails
• Photography at viewpoints
• Boating in lakes
• Local market shopping
• Adventure sports (paragliding, rock climbing)

🏖️ **Beach Destinations**
• Water sports (jet skiing, parasailing)
• Beach hopping
• Sunset viewing
• Nightlife & parties
• Island hopping tours

🏰 **Heritage Cities**
• Palace & fort tours
• Cultural shows & performances
• Shopping for handicrafts
• Food tours
• Photography walks

🌿 **Nature Destinations**
• Wildlife safaris
• Bird watching
• Nature walks
• Camping
• River rafting

**Pro Tips:**
• Book activities in advance
• Check weather conditions
• Carry necessary permits
• Follow safety guidelines
• Ask about group discounts

What type of activities interest you most?`;
    }

    // Default intelligent response
    return `🤔 **I understand you're interested in "${userMessage}"!**

I can help you with:

🗺️ **Trip Planning** - Complete itineraries and recommendations
🏨 **Accommodations** - Best places to stay
🍽️ **Food Guide** - Local cuisine and restaurants
🎯 **Activities** - Things to do and attractions
💰 **Budget Planning** - Cost estimates and money-saving tips
🚗 **Transportation** - How to get around
📅 **Best Time** - Weather and seasonal information
🎒 **Packing Tips** - What to bring

Could you be more specific about what you'd like to know? For example:
• "Plan a 3-day trip to Goa"
• "Best restaurants in Mumbai"
• "Budget for Rajasthan trip"
• "Activities in Kerala"

I'm here to make your travel planning easy and fun! 🌍`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    const newMessage = {
      id: Date.now(),
      type: 'user',
      content: userInput.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setUserInput('');
    setIsLoading(true);

    // Generate intelligent AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(userInput.trim(), conversationContext);
      
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: aiResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 1200);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <HiX className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <HiChat className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-40 w-[28rem] h-[36rem] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden md:w-[28rem] md:h-[36rem]"
            style={{
              '@media (max-width: 768px)': {
                width: '90vw',
                height: '70vh',
                right: '5vw',
                bottom: '5vh'
              }
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-blue-600 text-white">
              <div className="flex items-center">
                <HiSparkles className="w-5 h-5 mr-2" />
                <h3 className="font-semibold">Assistant</h3>
              </div>
              <button
                onClick={toggleChat}
                className="p-1 hover:bg-blue-700 rounded-full transition-colors duration-200"
              >
                <HiX className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-700">
              {/* Label for chatbot messages */}
              <div className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-3">
                Others
              </div>
              
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white rounded-br-sm'
                        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 rounded-bl-sm'
                    }`}
                  >
                    <div className="whitespace-pre-line">
                      {message.content.split('**').map((part, index) => 
                        index % 2 === 1 ? (
                          <strong key={index} className="font-semibold">{part}</strong>
                        ) : (
                          part
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 rounded-lg rounded-bl-sm px-3 py-2 max-w-xs">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-500"></div>
                      <span className="text-sm">AI is thinking...</span>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 bg-gray-100 dark:bg-gray-600 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setUserInput('Plan a trip to Goa')}
                  className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors duration-200"
                >
                  🏖️ Goa Trip
                </button>
                <button
                  onClick={() => setUserInput('Budget for Rajasthan')}
                  className="px-2 py-1 text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full hover:bg-green-200 dark:hover:bg-green-800 transition-colors duration-200"
                >
                  💰 Budget Help
                </button>
                <button
                  onClick={() => setUserInput('Best time to visit Kerala')}
                  className="px-2 py-1 text-xs bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors duration-200"
                >
                  🌤️ Weather
                </button>
                <button
                  onClick={() => setUserInput('Activities in Mahabaleshwar')}
                  className="px-2 py-1 text-xs bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded-full hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors duration-200"
                >
                  🎯 Activities
                </button>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
              <form onSubmit={handleSubmit} className="flex space-x-2">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Ask about travel..."
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !userInput.trim()}
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <HiPaperAirplane className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Responsive Styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .fixed.bottom-24.right-6 {
            width: 90vw !important;
            height: 70vh !important;
            right: 5vw !important;
            bottom: 5vh !important;
          }
        }
      `}</style>
    </>
  );
};

export default ChatWidget;
