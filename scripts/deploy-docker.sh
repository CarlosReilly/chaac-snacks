#!/bin/bash

# Deploy with Docker
echo "Building and deploying with Docker..."

# Check if Docker is installed
if ! command -v docker &> /dev/null
then
    echo "Docker not found. Please install Docker first."
    exit 1
fi

# Build the Docker image
echo "Building Docker image..."
docker build -t chaac-snacks .

# Run the Docker container
echo "Running Docker container..."
docker run -d -p 5000:5000 --name chaac-snacks-app chaac-snacks

echo "Docker deployment completed!"
echo "Application is running at http://localhost:5000"