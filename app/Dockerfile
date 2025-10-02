# Use slim Python image
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Install dependencies first (better caching)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Install gunicorn for production
RUN pip install "gunicorn[uvicorn]"

# Copy app code, templates, and static assets
COPY app/ ./app/
COPY static/ ./static/
COPY templates/ ./templates/

# Expose port for Cloud Run
EXPOSE 8080

# Run using Gunicorn with Uvicorn workers (2 workers for concurrency)
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8080", "--proxy-headers"]