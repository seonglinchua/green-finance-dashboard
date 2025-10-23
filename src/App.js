import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Leaf, Zap, Award, Bell, Star, Target, X, CheckCircle, DollarSign } from 'lucide-react';

function App() {
  // State Management
  const [timeframe, setTimeframe] = useState('6m');
  const [showWatchlist, setShowWatchlist] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Watchlist Data
  const [watchlist, setWatchlist] = useState([
    {
      id: 1,
      name: 'SolarPower Inc',
      ticker: 'SLRP',
      price: '$124.50',
      change: '+8.2%',
      changeValue: 8.2,
      esgRating: 9.2,
      sector: 'Solar Energy',
      inPortfolio: false,
    },
    {
      id: 2,
      name: 'WindTech Solutions',
      ticker: 'WDTX',
      price: '$89.75',
      change: '+5.4%',
      changeValue: 5.4,
      esgRating: 8.8,
      sector: 'Wind Energy',
      inPortfolio: false,
    },
    {
      id: 3,
      name: 'EcoWater Systems',
      ticker: 'ECOW',
      price: '$156.30',
      change: '+12.1%',
      changeValue: 12.1,
      esgRating: 9.5,
      sector: 'Water Treatment',
      inPortfolio: false,
    },
    {
      id: 4,
      name: 'GreenTech Battery',
      ticker: 'GTBX',
      price: '$67.20',
      change: '+3.9%',
      changeValue: 3.9,
      esgRating: 8.5,
      sector: 'Battery Tech',
      inPortfolio: false,
    },
  ]);

  // Notifications Data
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'milestone',
      title: 'Portfolio Milestone Reached',
      message: 'Your portfolio has crossed $73,000!',
      time: '2 hours ago',
      read: false,
      icon: 'trophy',
      color: 'emerald',
    },
    {
      id: 2,
      type: 'dividend',
      title: 'Dividend Payment Received',
      message: 'SolarPower Inc paid $125.50 dividend',
      time: '5 hours ago',
      read: false,
      icon: 'dollar',
      color: 'green',
    },
    {
      id: 3,
      type: 'esg',
      title: 'ESG Score Improved',
      message: 'Your portfolio ESG score increased to 8.7',
      time: '1 day ago',
      read: false,
      icon: 'leaf',
      color: 'lime',
    },
    {
      id: 4,
      type: 'market',
      title: 'Market Alert',
      message: 'Green energy sector up 5.2% today',
      time: '1 day ago',
      read: true,
      icon: 'trending',
      color: 'teal',
    },
  ]);

  // Investment Goals Data
  const [goals] = useState([
    {
      id: 1,
      name: 'Carbon Offset Target',
      type: 'environmental',
      current: 82.6,
      target: 100,
      unit: 'tons CO₂',
      deadline: 'Dec 2025',
      color: 'emerald',
    },
    {
      id: 2,
      name: 'Annual Return Goal',
      type: 'financial',
      current: 18.5,
      target: 25,
      unit: '%',
      deadline: 'Dec 2025',
      color: 'green',
    },
    {
      id: 3,
      name: 'ESG Score Target',
      type: 'sustainability',
      current: 8.7,
      target: 9.5,
      unit: '/10',
      deadline: 'Dec 2025',
      color: 'lime',
    },
    {
      id: 4,
      name: 'Green Investment Amount',
      type: 'investment',
      current: 73000,
      target: 100000,
      unit: '$',
      deadline: 'Jun 2026',
      color: 'teal',
    },
  ]);

  // Chart Data
  const investmentData = [
    { month: 'Jan', value: 45000, benchmark: 42000, esgIndex: 43000 },
    { month: 'Feb', value: 52000, benchmark: 48000, esgIndex: 49500 },
    { month: 'Mar', value: 58000, benchmark: 52000, esgIndex: 54000 },
    { month: 'Apr', value: 61000, benchmark: 55000, esgIndex: 57000 },
    { month: 'May', value: 68000, benchmark: 58500, esgIndex: 61000 },
    { month: 'Jun', value: 73000, benchmark: 62000, esgIndex: 64500 },
  ];

  const portfolioMix = [
    { name: 'Solar Energy', value: 35, color: '#fbbf24' },
    { name: 'Wind Energy', value: 25, color: '#34d399' },
    { name: 'Water Treatment', value: 20, color: '#60a5fa' },
    { name: 'Battery Tech', value: 20, color: '#a78bfa' },
  ];

  const carbonOffsetData = [
    { quarter: 'Q1', offset: 15.2 },
    { quarter: 'Q2', offset: 18.5 },
    { quarter: 'Q3', offset: 22.1 },
    { quarter: 'Q4', offset: 26.8 },
  ];

  // Helper Functions
  const toggleWatchlistItem = (id) => {
    setWatchlist(watchlist.map(item =>
      item.id === id ? { ...item, inPortfolio: !item.inPortfolio } : item
    ));
  };

  const removeFromWatchlist = (id) => {
    setWatchlist(watchlist.filter(item => item.id !== id));
  };

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const dismissNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const colorMap = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    green: 'bg-green-50 text-green-700 border-green-200',
    lime: 'bg-lime-50 text-lime-700 border-lime-200',
    teal: 'bg-teal-50 text-teal-700 border-teal-200',
  };

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'milestone': return <Award className="w-5 h-5" />;
      case 'dividend': return <DollarSign className="w-5 h-5" />;
      case 'esg': return <Leaf className="w-5 h-5" />;
      case 'market': return <TrendingUp className="w-5 h-5" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2 rounded-lg">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">GreenFin</h1>
                <p className="text-sm text-gray-600">Green Finance Dashboard</p>
              </div>
            </div>

            {/* Timeframe Selector */}
            <div className="flex items-center space-x-4">
              <div className="flex bg-gray-100 rounded-lg p-1">
                {['3m', '6m', '1y', 'all'].map((period) => (
                  <button
                    key={period}
                    onClick={() => setTimeframe(period)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      timeframe === period
                        ? 'bg-white text-green-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {period.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Watchlist Toggle */}
              <button
                onClick={() => setShowWatchlist(!showWatchlist)}
                className={`p-3 rounded-full transition-all hover:scale-110 ${
                  showWatchlist ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <Star className="w-5 h-5" fill={showWatchlist ? 'white' : 'none'} />
              </button>

              {/* Notifications Bell */}
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-3 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all hover:scale-110"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          {/* Left Content */}
          <div className={`flex-1 transition-all duration-300 ${showWatchlist ? 'mr-80' : ''}`}>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all hover:scale-105 border-l-4 border-green-500">
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-green-600 text-sm font-semibold">+18.5%</span>
                </div>
                <h3 className="text-gray-600 text-sm font-medium">Portfolio Value</h3>
                <p className="text-3xl font-bold text-gray-900 mt-1">$73,000</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all hover:scale-105 border-l-4 border-emerald-500">
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <Leaf className="w-6 h-6 text-emerald-600" />
                  </div>
                  <span className="text-emerald-600 text-sm font-semibold">+12.3%</span>
                </div>
                <h3 className="text-gray-600 text-sm font-medium">Carbon Offset</h3>
                <p className="text-3xl font-bold text-gray-900 mt-1">82.6 <span className="text-lg">tons</span></p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all hover:scale-105 border-l-4 border-yellow-500">
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-yellow-100 p-3 rounded-lg">
                    <Zap className="w-6 h-6 text-yellow-600" />
                  </div>
                  <span className="text-yellow-600 text-sm font-semibold">+8.7%</span>
                </div>
                <h3 className="text-gray-600 text-sm font-medium">Energy Saved</h3>
                <p className="text-3xl font-bold text-gray-900 mt-1">1,247 <span className="text-lg">MWh</span></p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all hover:scale-105 border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-blue-600 text-sm font-semibold">Excellent</span>
                </div>
                <h3 className="text-gray-600 text-sm font-medium">ESG Score</h3>
                <p className="text-3xl font-bold text-gray-900 mt-1">8.7 <span className="text-lg">/10</span></p>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Investment Growth Chart */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Investment Growth</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={investmentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#10b981"
                      strokeWidth={3}
                      name="Portfolio Value"
                      dot={{ fill: '#10b981', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Portfolio Mix Chart */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Portfolio Mix</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={portfolioMix}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {portfolioMix.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Carbon Offset Impact */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Carbon Offset Impact</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={carbonOffsetData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="quarter" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    />
                    <Bar dataKey="offset" fill="#10b981" name="CO₂ Offset (tons)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Performance Comparison */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Performance Comparison</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={investmentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#10b981"
                      strokeWidth={2}
                      name="Your Portfolio"
                    />
                    <Line
                      type="monotone"
                      dataKey="benchmark"
                      stroke="#6b7280"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Market Average"
                    />
                    <Line
                      type="monotone"
                      dataKey="esgIndex"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="ESG Index"
                    />
                  </LineChart>
                </ResponsiveContainer>

                {/* Benchmark Cards */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                    <p className="text-xs text-gray-600 mb-1">vs Market Avg</p>
                    <p className="text-lg font-bold text-green-600">+16.4% ⭐</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                    <p className="text-xs text-gray-600 mb-1">vs ESG Index</p>
                    <p className="text-lg font-bold text-blue-600">+13.9% ⭐</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Investment Goals */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Investment Goals</h3>
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-green-600" />
                    <span className="text-gray-600">Active: <span className="font-bold text-gray-900">{goals.length}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-600">On Track: <span className="font-bold text-gray-900">{goals.filter(g => (g.current / g.target) >= 0.7).length}</span></span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {goals.map((goal) => {
                  const progress = (goal.current / goal.target) * 100;
                  const remaining = goal.target - goal.current;

                  return (
                    <div key={goal.id} className={`border-2 rounded-lg p-4 ${colorMap[goal.color]}`}>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-bold text-gray-900">{goal.name}</h4>
                          <p className="text-sm text-gray-600 mt-1">Deadline: {goal.deadline}</p>
                        </div>
                        <span className="text-2xl font-bold">{progress.toFixed(0)}%</span>
                      </div>

                      <div className="w-full bg-white rounded-full h-3 mb-3 overflow-hidden">
                        <div
                          className={`h-3 rounded-full transition-all duration-500 ${
                            goal.color === 'emerald' ? 'bg-emerald-500' :
                            goal.color === 'green' ? 'bg-green-500' :
                            goal.color === 'lime' ? 'bg-lime-500' :
                            'bg-teal-500'
                          }`}
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-700">
                          Current: <span className="font-bold">{goal.current.toLocaleString()}{goal.unit}</span>
                        </span>
                        <span className="text-gray-700">
                          Target: <span className="font-bold">{goal.target.toLocaleString()}{goal.unit}</span>
                        </span>
                      </div>

                      <div className="mt-2 text-sm text-gray-600">
                        Remaining: <span className="font-bold text-gray-900">{remaining.toLocaleString()}{goal.unit}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Impact Statistics Footer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <Leaf className="w-8 h-8 opacity-80" />
                  <span className="text-sm font-semibold bg-white bg-opacity-20 px-3 py-1 rounded-full">Impact</span>
                </div>
                <h3 className="text-sm font-medium opacity-90">Total Green Impact</h3>
                <p className="text-3xl font-bold mt-1">$73,000</p>
                <p className="text-sm opacity-80 mt-2">Making a difference</p>
              </div>

              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <Target className="w-8 h-8 opacity-80" />
                  <span className="text-sm font-semibold bg-white bg-opacity-20 px-3 py-1 rounded-full">Active</span>
                </div>
                <h3 className="text-sm font-medium opacity-90">Active Investments</h3>
                <p className="text-3xl font-bold mt-1">24</p>
                <p className="text-sm opacity-80 mt-2">Diverse portfolio</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <Award className="w-8 h-8 opacity-80" />
                  <span className="text-sm font-semibold bg-white bg-opacity-20 px-3 py-1 rounded-full">Lives</span>
                </div>
                <h3 className="text-sm font-medium opacity-90">Community Impact</h3>
                <p className="text-3xl font-bold mt-1">15,400+</p>
                <p className="text-sm opacity-80 mt-2">People affected</p>
              </div>
            </div>
          </div>

          {/* Watchlist Sidebar */}
          {showWatchlist && (
            <div className="fixed right-0 top-20 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto z-40 border-l border-gray-200">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Watchlist</h2>
                  <button
                    onClick={() => setShowWatchlist(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                <div className="space-y-4">
                  {watchlist.map((item) => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-600">{item.ticker}</p>
                        </div>
                        <button
                          onClick={() => removeFromWatchlist(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mb-3">
                        <span className="text-lg font-bold text-gray-900">{item.price}</span>
                        <span className={`text-sm font-semibold ${
                          item.changeValue >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {item.change}
                        </span>
                      </div>

                      <div className="mb-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">ESG Rating</span>
                          <span className="font-bold text-gray-900">{item.esgRating}/10</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full transition-all"
                            style={{ width: `${(item.esgRating / 10) * 100}%` }}
                          />
                        </div>
                      </div>

                      <p className="text-xs text-gray-500 mb-3">{item.sector}</p>

                      <button
                        onClick={() => toggleWatchlistItem(item.id)}
                        className={`w-full py-2 px-4 rounded-lg font-medium transition-all ${
                          item.inPortfolio
                            ? 'bg-green-500 text-white hover:bg-green-600'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {item.inPortfolio ? 'In Portfolio ✓' : 'Add to Portfolio'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Notifications Panel */}
      {showNotifications && (
        <div className="fixed top-20 right-4 w-96 bg-white rounded-xl shadow-2xl z-50 max-h-[600px] overflow-hidden border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-green-50 to-emerald-50">
            <h3 className="font-bold text-gray-900 text-lg">Notifications</h3>
            <button
              onClick={() => setShowNotifications(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="overflow-y-auto max-h-[540px]">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No notifications</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                      !notif.read ? 'bg-green-50' : ''
                    }`}
                    onClick={() => markNotificationAsRead(notif.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${colorMap[notif.color]}`}>
                        {getNotificationIcon(notif.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-gray-900 text-sm">{notif.title}</h4>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              dismissNotification(notif.id);
                            }}
                            className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-gray-500">{notif.time}</span>
                          {!notif.read && (
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
