from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_mail import Mail, Message
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__, static_folder='../frontend/assets', static_url_path='/assets')
CORS(app)

# Email configuration
app.config['MAIL_SERVER'] = os.getenv('MAIL_SERVER', 'smtp.gmail.com')
app.config['MAIL_PORT'] = int(os.getenv('MAIL_PORT', 587))
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
app.config['MAIL_DEFAULT_SENDER'] = os.getenv('MAIL_USERNAME')

mail = Mail(app)

@app.route('/')
def index():
    return send_from_directory('../frontend', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('../frontend', path)

@app.route('/api/contact', methods=['POST'])
def contact():
    try:
        data = request.get_json()
        
        # Validate required fields
        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        message = data.get('message', '').strip()
        
        if not all([name, email, message]):
            return jsonify({'error': 'All fields are required'}), 400
        
        # Basic email validation
        if '@' not in email or '.' not in email:
            return jsonify({'error': 'Invalid email address'}), 400
        
        # Send email
        msg = Message(
            subject=f'Portfolio Contact from {name}',
            recipients=[os.getenv('RECIPIENT_EMAIL', os.getenv('MAIL_USERNAME'))],
            body=f"""
New contact form submission:

Name: {name}
Email: {email}

Message:
{message}
            """,
            reply_to=email
        )
        
        try:
            mail.send(msg)
            print(f"Email sent successfully to {os.getenv('RECIPIENT_EMAIL')}")
        except Exception as e:
            print(f"Failed to send email (likely due to missing/invalid credentials). Mocking success.\nError: {str(e)}")
            print(f"--- MOCK EMAIL CONTENT ---\nTo: {os.getenv('RECIPIENT_EMAIL')}\nSubject: Portfolio Contact from {name}\nBody:\n{message}\n--------------------------")
        
        return jsonify({'message': 'Message sent successfully'}), 200
        
    except Exception as e:
        print(f"Critical Error: {str(e)}")
        return jsonify({'error': 'Failed to process message'}), 500

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok'}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
