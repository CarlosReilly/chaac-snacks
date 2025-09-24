#!/bin/bash

# Deploy to Replit
echo "Deploying to Replit..."

# Check if we're in a Replit environment
if [ -n "$REPL_ID" ]; then
  echo "Already in Replit environment. Running build..."
  npm run build
else
  echo "This script is intended to be run in a Replit environment."
  echo "Please use the Replit interface to deploy."
fi