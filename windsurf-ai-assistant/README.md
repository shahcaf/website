# Windsurf AI Assistant

Your personal AI-powered windsurfing assistant that helps you make better decisions about gear, technique, and weather conditions.

## Features

- Smart gear recommendations based on wind conditions
- Weather forecasting integration
- Technique coaching and safety tips
- 24/7 Q&A support for windsurfing-related questions

## Setup

1. Install the required dependencies:
```bash
pip install -r requirements.txt
```

2. Create a `.env` file in the project root with your API keys:
```
OPENAI_API_KEY=your_openai_api_key
WEATHER_API_KEY=your_weather_api_key
```

## Usage

```python
from windsurf_ai import WindsurfAI

# Initialize the assistant
ai = WindsurfAI("your_openai_api_key")

# Example queries
response = ai.process_query("What gear should I use for 20-knot winds?")
print(response)

# Get weather forecast
forecast = ai.get_weather_forecast("Tel Aviv")
print(forecast)
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
