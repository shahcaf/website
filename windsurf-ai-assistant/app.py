from flask import Flask, request, jsonify
from windsurf_ai import WindsurfAI
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
ai = WindsurfAI(os.getenv('OPENAI_API_KEY'))

@app.route('/')
def home():
    return app.send_static_file('index.html')

@app.route('/api/query', methods=['POST'])
def query():
    data = request.get_json()
    query = data.get('query')
    location = data.get('location')
    
    response = ai.process_query(query, location)
    return jsonify(response)

if __name__ == '__main__':
    app.run(debug=True)
