const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Mock Data
const categories = [
  { id: 1, name: 'Real Estate', count: '12,840 ads', icon: '🏠', color: 'var(--pill-blue)' },
  { id: 2, name: 'Cars & Motors', count: '8,210 ads', icon: '🚗', color: 'var(--pill-lilac)' },
  { id: 3, name: 'Beauty & Health', count: '4,520 ads', icon: '💄', color: 'var(--pill-pink)' },
  { id: 4, name: 'All for Home', count: '9,430 ads', icon: '🛋️', color: 'var(--pill-peach)' },
  { id: 5, name: 'Pets & Staff', count: '2,180 ads', icon: '🐾', color: 'var(--pill-mint)' },
  { id: 6, name: 'Electronics', count: '15,320 ads', icon: '📱', color: 'var(--pill-yellow)' },
  { id: 7, name: 'Fashion', count: '11,705 ads', icon: '👗', color: 'var(--pill-rose)' },
  { id: 8, name: 'Sports & Hobby', count: '3,640 ads', icon: '⚽', color: 'var(--pill-sage)' },
  { id: 9, name: 'Jobs', count: '6,290 ads', icon: '💼', color: 'var(--pill-blue)' },
  { id: 10, name: 'Services', count: '7,815 ads', icon: '🛠️', color: 'var(--pill-lilac)' },
  { id: 11, name: 'Music & Art', count: '1,940 ads', icon: '🎸', color: 'var(--pill-mint)' },
  { id: 12, name: 'Free stuff', count: '560 ads', icon: '🎁', color: 'var(--pill-yellow)' }
];

const listings = [
  {
    id: 1,
    title: 'Beachfront villa with private pool — Kata Beach',
    price: '$ 4,250',
    priceUnit: '/ month',
    location: 'Phuket',
    time: '2 hr ago',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80',
    badge: 'Boosted',
    badgeColor: 'green',
    saved: true
  },
  {
    id: 2,
    title: 'iPad Pro 11" 256GB — sealed, 2-year warranty',
    price: '$ 720',
    location: 'Bangkok',
    time: '5 hr ago',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80',
    badge: 'New',
    saved: false
  },
  {
    id: 3,
    title: 'Vintage Vespa GTV 250 — fully restored, original paint',
    price: '$ 2,950',
    location: 'Chiang Mai',
    time: 'Yesterday',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=80',
    saved: false
  },
  {
    id: 4,
    title: 'Rolex Submariner 41mm — 2022, full set',
    price: '$ 8,400',
    location: 'Bangkok',
    time: '3 hr ago',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    badge: 'Boosted',
    badgeColor: 'green',
    saved: true
  },
  {
    id: 5,
    title: 'MacBook Pro 14" M3 — barely used, AppleCare+',
    price: '$ 1,650',
    location: 'Pattaya',
    time: '1 hr ago',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
    saved: false
  },
  {
    id: 6,
    title: 'French Bulldog puppy — vaccinated, papered, 12 weeks',
    price: '$ 1,200',
    location: 'Hua Hin',
    time: '30 min ago',
    image: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=900&q=80',
    badge: 'New',
    saved: false
  },
  {
    id: 7,
    title: 'Walnut lounge chair — local artisan, like new',
    price: '$ 380',
    location: 'Bangkok',
    time: '4 hr ago',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    saved: false
  },
  {
    id: 8,
    title: 'Trek Marlin 8 — full carbon, 27.5", upgraded brakes',
    price: '$ 980',
    location: 'Krabi',
    time: '6 hr ago',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80',
    badge: 'Boosted',
    badgeColor: 'green',
    saved: false
  }
];

// API Endpoints
app.get('/api/categories', (req, res) => {
  res.json(categories);
});

app.get('/api/listings', (req, res) => {
  res.json(listings);
});

// Fallback to index.html for any other route
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
