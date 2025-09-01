#!/bin/bash

echo "🚀 Starting Todo App with Webpack..."

# Build shared components first
echo "📦 Building shared components..."
cd shared && npm run build && cd ..

# Start host application with Webpack
echo "🏠 Starting host application on http://localhost:3000"
cd host && npm run dev
