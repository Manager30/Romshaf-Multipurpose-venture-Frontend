#!/bin/bash
# ROMSHAF Setup Script - Run this to get started quickly

echo "🌟 ROMSHAF E-Commerce Setup"
echo "================================"

# Backend Setup
echo "📦 Setting up backend..."
cd server
npm install
cp .env.example .env
echo "✓ Backend dependencies installed"
echo "  → Navigate to server folder and run: npm run dev"

# Frontend Setup  
echo ""
echo "⚙️  Setting up frontend..."
cd ..
npm install
echo "✓ Frontend dependencies installed"
echo "  → In root folder, run: npm run dev"

echo ""
echo "================================"
echo "🚀 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Terminal 1: cd server && npm run dev"
echo "2. Terminal 2: npm run dev"
echo "3. Open http://localhost:5173"
echo ""
echo "Admin Passkey: ROMSHAF-ADMIN-37971907-SECURE"
echo ""
echo "Happy selling! 🎉"
