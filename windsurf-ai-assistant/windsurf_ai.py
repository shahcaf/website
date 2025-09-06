import openai
import requests
from datetime import datetime
import json
from typing import Dict, Any

class WindsurfAI:
    def __init__(self, api_key: str):
        self.api_key = api_key
        openai.api_key = api_key
        self.weather_api_key = "YOUR_WEATHER_API_KEY"  # Replace with actual API key

    def get_weather_forecast(self, location: str) -> Dict[str, Any]:
        """Get weather forecast for a specific location"""
        try:
            url = f"https://api.openweathermap.org/data/2.5/weather?q={location}&appid={self.weather_api_key}"
            response = requests.get(url)
            return response.json()
        except Exception as e:
            return {"error": str(e)}

    def recommend_gear(self, wind_speed: float) -> Dict[str, str]:
        """Recommend appropriate windsurfing gear based on wind speed"""
        if wind_speed < 10:
            return {
                "sail_size": "5.5-6.5m²",
                "board_type": "freeride",
                "board_size": "120-130L",
                "mast_length": "460cm"
            }
        elif wind_speed < 20:
            return {
                "sail_size": "4.5-5.5m²",
                "board_type": "freeride/freestyle",
                "board_size": "100-110L",
                "mast_length": "430cm"
            }
        else:
            return {
                "sail_size": "3.5-4.5m²",
                "board_type": "freestyle",
                "board_size": "80-90L",
                "mast_length": "400cm"
            }

    def get_technique_advice(self, skill_level: str, wind_speed: float) -> str:
        """Provide technique advice based on skill level and wind conditions"""
        prompt = f"""
        Provide windsurfing technique advice for a {skill_level} level windsurfer in {wind_speed} knot winds.
        Include:
        1. Body positioning
        2. Sail control
        3. Board control
        4. Safety considerations
        """
        
        try:
            response = openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are a professional windsurfing instructor."},
                    {"role": "user", "content": prompt}
                ]
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"Error generating advice: {str(e)}"

    def process_query(self, query: str, location: str = None) -> Dict[str, Any]:
        """Process user query and provide appropriate response"""
        try:
            # Analyze query type
            if "weather" in query.lower() or "forecast" in query.lower():
                if not location:
                    return {"error": "Location is required for weather queries"}
                return self.get_weather_forecast(location)
            
            elif "gear" in query.lower() or "equipment" in query.lower():
                wind_speed = self._extract_wind_speed(query)
                if not wind_speed:
                    return {"error": "Please specify wind speed"}
                return self.recommend_gear(wind_speed)
            
            elif "technique" in query.lower() or "how to" in query.lower():
                skill_level = self._extract_skill_level(query)
                wind_speed = self._extract_wind_speed(query)
                if not skill_level or not wind_speed:
                    return {"error": "Please specify skill level and wind speed"}
                return {"advice": self.get_technique_advice(skill_level, wind_speed)}
            
            else:
                # General query - use OpenAI
                response = openai.ChatCompletion.create(
                    model="gpt-3.5-turbo",
                    messages=[
                        {"role": "system", "content": "You are a professional windsurfing AI assistant."},
                        {"role": "user", "content": query}
                    ]
                )
                return {"response": response.choices[0].message.content}
                
        except Exception as e:
            return {"error": str(e)}

    def _extract_wind_speed(self, text: str) -> float:
        """Extract wind speed from text (e.g., "20 knots", "15-20 knots")"""
        import re
        match = re.search(r'\b(?:\d+(?:\.\d+)?)-(?:\d+(?:\.\d+)?)?\b', text)
        if match:
            return float(match.group())
        return None

    def _extract_skill_level(self, text: str) -> str:
        """Extract skill level from text (beginner, intermediate, advanced)"""
        if "beginner" in text.lower():
            return "beginner"
        elif "intermediate" in text.lower():
            return "intermediate"
        elif "advanced" in text.lower():
            return "advanced"
        return None

# Example usage
def main():
    ai = WindsurfAI("YOUR_OPENAI_API_KEY")  # Replace with actual API key
    
    # Example queries
    queries = [
        "What gear should I use for 20-knot winds?",
        "How do I water start properly?",
        "What's the forecast at my favorite spot?"
    ]
    
    for query in queries:
        response = ai.process_query(query, location="Tel Aviv")
        print(f"\nQuery: {query}")
        print("Response:", json.dumps(response, indent=2))

if __name__ == "__main__":
    main()
