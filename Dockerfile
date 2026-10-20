# CLXI Engine - Production Azure Container App Dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Copy backend dependencies
COPY requirements.txt* ./
RUN pip install --no-cache-dir fastapi uvicorn pydantic openai

# Copy application source
COPY backend/ ./backend/
COPY frontend/ ./frontend/

EXPOSE 8000

ENV HOST=0.0.0.0
ENV PORT=8000

# Start Uvicorn production server
CMD ["python", "-m", "uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
