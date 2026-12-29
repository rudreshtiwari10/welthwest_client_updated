import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { activityService } from '../services/api';
import { SparklesIcon, ChartBarIcon, ChatBubbleLeftRightIcon, CpuChipIcon, BeakerIcon, ChevronLeftIcon, ChevronRightIcon, RocketLaunchIcon } from '@heroicons/react/24/outline';
import FeatureVideo from '../components/FeatureVideo';
import QuickStartGuide from '../components/QuickStartGuide';
import NetworkBackground from '../components/NetworkBackground';
import AssistantWidget from '../components/AssistantWidget';
import SnakeBorder from '../components/SnakeBorder';
import ServicesSection from '../components/home/ServicesSection';
import FounderSection from '../components/home/FounderSection';
import { VIDEO_URLS, POSTER_URLS } from '../config/videoUrls';
import { SeasonalHeroChip, SeasonalOrnament } from '../components/seasonal/SeasonalLayer';
import BacktestLeaderboard from '../components/home/BacktestLeaderboard';


const HomePage: React.FC = () => {
  usePageMeta({
    title: 'WelthWest – Free AI Stock Screener, Backtesting & AI Chat for NSE/BSE | India',
    description:
      'WelthWest is a free AI platform for Indian stock markets. Welth Market Regime screens NSE/BSE stocks by bull/bear/sideways regime and anomaly score, Welth Lab backtests trading strategies on NIFTY, Bank NIFTY and 500+ stocks with no code, and Welth AI Assistant answers any market or finance question in real time. Built for traders, investors and fund managers.',
  });

  const [dynamicWord, setDynamicWord] = useState('Trading');
  const [isTyping, setIsTyping] = useState(false);
  const [displayText, setDisplayText] = useState('Trading');
  const [isQuickStartOpen, setIsQuickStartOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Words to animate through
  // const animatedWords = ['Stock', 'Indices', 'Global', 'Investment'];
  const dynamicWords = useMemo(() => ['Forecasting', 'Welth Lab', 'Analysis'], []);

  // Testimonials data
  const testimonials = useMemo(() => [
    {
      text: "The automated market analysis empowers our team to rapidly identify trends and anomalies, streamlining idea generation and tactical planning.",
      category: "Market Analysis"
    },
    {
      text: "I rely on WelthWest's AI Market Analysis for objective, timely evaluation—particularly valuable during volatile periods",
      category: "AI Analysis"
    },
    {
      text: "Instant access to platform features without registration enhances my workflow and helps me act on opportunities quickly.",
      category: "User Experience"
    },
    {
      text: "A well-designed dashboard centralizes trading insights, forecasts, and analytics—maximizing productivity with minimal setup",
      category: "Dashboard"
    },
    {
      text: "Real-time AI updates keep me aligned with market moves—critical for accuracy in tactical execution",
      category: "Real-time Updates"
    },
    {
      text: "Most platforms want email or payment up front. Here I just clicked 'Get Forecast' and started learning—superb experience!",
      category: "Getting Started"
    },
    {
      text: "Pattern scanner caught an ascending triangle before my broker even flagged it. Loving the instant chart patterns!",
      category: "Pattern Recognition"
    },
    {
      text: "The regime detection tool is invaluable—it adapts my strategies to changing market conditions with clarity and speed.",
      category: "Regime Detection"
    }
  ], []);

  // Get the longest word to set a fixed width
  // const longestWord = dynamicWords.reduce((a, b) => a.length > b.length ? a : b, '');

  // Dynamic word typing effect
  useEffect(() => {
    const typingInterval = 150; // ms per character
    const wordChangeInterval = 4000; // ms between word changes

    // Function to handle the typing effect
    const typeWord = (word: string, index: number = 0) => {
      if (index <= word.length) {
        setDisplayText(word.substring(0, index));
        setTimeout(() => typeWord(word, index + 1), typingInterval);
      } else {
        setIsTyping(false);
      }
    };

    // Change word periodically
    const interval = setInterval(() => {
      setIsTyping(true);
      const currentIndex = dynamicWords.indexOf(dynamicWord);
      const nextWord = dynamicWords[(currentIndex + 1) % dynamicWords.length];
      setDynamicWord(nextWord);
      typeWord(nextWord);
    }, wordChangeInterval);

    // Initial typing
    if (displayText === '') {
      setIsTyping(true);
      typeWord(dynamicWord);
    }

    return () => clearInterval(interval);
  }, [dynamicWord, dynamicWords, displayText]);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Testimonial navigation functions
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  return (
    <div className="relative min-h-screen">
      {/* Geometric Network Background */}
      <NetworkBackground />

      <div className="container mx-auto px-4 py-8 relative z-10">

        {/* Elegant Hero Section with AI Feature Buttons */}
        <section className="mb-12 max-w-4xl mx-auto">
          <div className="season-hero relative overflow-hidden rounded-xl bg-white dark:bg-dark-300 shadow-xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
            {/* Galaxy snake border animation */}
            <SnakeBorder />
            {/* Content */}
            <div className="relative py-10 px-6 text-center" style={{ minHeight: '200px', zIndex: 10 }}>


              <SeasonalHeroChip />
              <h1 className="text-3xl md:text-4xl font-bold mb-6 flex flex-col sm:flex-row items-center justify-center gap-2 text-gray-900 dark:text-white">
                <span>Discover the Power of AI in</span>
                <div className="relative inline-block" style={{ minWidth: '140px', width: '140px' }}>
                  <span className={`bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text font-bold ${isTyping ? 'border-r-2 border-primary-500 animate-cursor' : ''}`}>
                    {displayText}
                  </span>
                </div>
              </h1>

              {/* Shine keyframe injected once */}
              <style>{`
                @keyframes hero-shine {
                  0%   { transform: translateX(-120%) skewX(-15deg); }
                  100% { transform: translateX(320%)  skewX(-15deg); }
                }
                .market-regime-shine::after {
                  content: '';
                  position: absolute;
                  inset: 0;
                  width: 45%;
                  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.32), transparent);
                  animation: hero-shine 2.8s ease-in-out infinite;
                  pointer-events: none;
                }
              `}</style>

              {/* Feature Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 max-w-4xl mx-auto items-center">
                {/* Welth AI Assistant */}
                <Link
                  to="/welth-ai-assistant"
                  className="market-regime-shine season-glow group relative flex items-center overflow-hidden bg-white dark:bg-dark-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 border border-purple-300/80 dark:border-purple-600/60 rounded-xl p-4 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg scale-[1.03]"
                  style={{ boxShadow: '0 0 10px 1px rgba(147,51,234,0.13)' }}
                >
                  <SeasonalOrnament />
                  {/* "New" badge */}
                  <span className="absolute top-1.5 right-1.5 inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white leading-none">
                    ✦ New
                  </span>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300 shadow-md flex-shrink-0">
                    <ChatBubbleLeftRightIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 dark:text-white text-base mb-0.5">Welth AI Assistant</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">Chat with AI for insights</p>
                    <span className="text-[10px] font-semibold text-purple-500 dark:text-purple-400">Try it now →</span>
                  </div>
                </Link>

                {/* Welth Market Regime — featured centre button */}
                <Link
                  to="/ai-screener"
                  className="market-regime-shine season-glow group relative flex items-center overflow-hidden bg-white dark:bg-dark-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 border border-indigo-300/80 dark:border-indigo-600/60 rounded-xl p-4 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg scale-[1.03]"
                  style={{ boxShadow: '0 0 10px 1px rgba(99,102,241,0.13)' }}
                >
                  <SeasonalOrnament />
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300 shadow-md flex-shrink-0">
                    <SparklesIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 dark:text-white text-base mb-0.5">Welth Market Regime</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">Market Analysis & screener</p>
                    <span className="text-[10px] font-semibold text-indigo-500 dark:text-indigo-400">Try it now →</span>
                  </div>
                </Link>

                {/* Backtesting */}
                <Link
                  to="/welth-lab"
                  className="market-regime-shine season-glow group relative flex items-center overflow-hidden bg-white dark:bg-dark-300 hover:bg-green-50 dark:hover:bg-green-900/20 border border-emerald-300/80 dark:border-emerald-600/60 rounded-xl p-4 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg scale-[1.03]"
                  style={{ boxShadow: '0 0 10px 1px rgba(16,185,129,0.13)' }}
                >
                  <SeasonalOrnament />
                  {/* "New" badge */}
                  <span className="absolute top-1.5 right-1.5 inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-gradient-to-r from-emerald-500 to-green-500 text-white leading-none">
                    ✦ New
                  </span>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300 shadow-md flex-shrink-0">
                    <BeakerIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 dark:text-white text-base mb-0.5">Welth Lab</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">Backtest your strategies</p>
                    <span className="text-[10px] font-semibold text-emerald-500 dark:text-emerald-400">Try it now →</span>
                  </div>
                </Link>
              </div>

              {/* Small sparkle decoration */}
              <div className="absolute top-4 right-4 opacity-30">
                <SparklesIcon className="h-5 w-5 text-primary-500 dark:text-primary-400 animate-pulse-slow" />
              </div>
            </div>
          </div>
        </section>

        {/* Quick Start Guide Button Section */}
        <section className="mb-12 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            New to WelthWest? Start Here!
          </h2>
          <button
            onClick={() => {
              activityService.trackActivity(activityService.FEATURE_QUICK_START);
              setIsQuickStartOpen(true);
            }}
            className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-300"
          >
            Quick Start
          </button>
        </section>
        {/* Backtesting best performers (replaced the indices slider) */}
        <BacktestLeaderboard />

        {/* Services + Founder */}
        <ServicesSection />
        <FounderSection />

        {/* Main Features Showcase */}
        <section className="mb-8 max-w-7xl mx-auto px-4">
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">AI Trading Tools & Backtesting Features</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover AI-driven analysis, intelligent chatbot assistance, and comprehensive backtesting tools
            </p>
          </div>

          {/* AI Analysis Feature */}
          <div className="mb-6">
            <div className="bg-white dark:bg-dark-300 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] group w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Text Content */}
                <div className="p-4 lg:p-5 flex flex-col justify-center">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mr-3">
                      <CpuChipIcon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">AI Market Analysis</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-3 leading-relaxed text-sm">
                    Leverage cutting-edge artificial intelligence to uncover hidden market patterns, predict regime changes, and receive data-driven investment recommendations tailored to your risk profile.
                  </p>
                  <div className="space-y-1.5 mb-4">
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Advanced market regime detection using ML algorithms</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Real-time pattern recognition and trend analysis</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Risk-adjusted portfolio recommendations</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Sentiment analysis from news and social media</span>
                    </div>
                  </div>
                  <Link
                    to="/ai-screener"
                    className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-all duration-300 w-fit group-hover:bg-primary-700 group-hover:shadow-lg"
                  >
                    Explore AI Analysis
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>

                {/* AI Analysis Video */}
                <div className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 p-4 lg:p-5 flex items-center justify-center">
                  <FeatureVideo
                    src={VIDEO_URLS.AI_ANALYSIS}
                    poster={POSTER_URLS.AI_ANALYSIS}
                    alt="AI Analysis Demo"
                    className="w-full max-w-md aspect-video"
                    priority={true}
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Backtesting Feature */}
          <div className="mb-6">
            <div className="bg-white dark:bg-dark-300 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] group w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Text Content */}
                <div className="p-4 lg:p-5 flex flex-col justify-center">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mr-3">
                      <BeakerIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Welth Lab</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-3 leading-relaxed text-sm">
                    Validate your trading strategies with comprehensive historical backtesting. Test multiple scenarios, analyze risk metrics, and optimize your approach using years of market data before committing real capital.
                  </p>
                  <div className="space-y-1.5 mb-4">
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Multi-timeframe historical data simulation</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Comprehensive performance analytics and metrics</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Risk-adjusted returns and drawdown analysis</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Strategy optimization and parameter tuning</span>
                    </div>
                  </div>
                  <Link
                    to="/welth-lab"
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-all duration-300 w-fit group-hover:bg-green-700 group-hover:shadow-lg"
                  >
                    Start Welth Lab
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>

                {/* Backtesting Video */}
                <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 lg:p-5 flex items-center justify-center">
                  <FeatureVideo
                    src={VIDEO_URLS.BACKTESTING}
                    poster={POSTER_URLS.BACKTESTING}
                    alt="Backtesting Demo"
                    className="w-full max-w-md aspect-video"
                    priority={false}
                    fetchPriority="auto"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* AI Chat Bot Feature - Reverse Layout */}
          <div className="mb-8">
            <div className="bg-white dark:bg-dark-300 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] group w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* WelthAI Chat Video - Left Side */}
                <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/20 p-6 lg:p-8 flex items-center justify-center order-2 lg:order-1">
                  <FeatureVideo
                    src=""
                    poster={POSTER_URLS.WELTHAI_CHAT}
                    alt="WelthAI Chat Demo"
                    className="w-full max-w-md aspect-video"
                    priority={false}
                    fetchPriority="low"
                  />
                </div>

                {/* Text Content - Right Side */}
                <div className="p-6 lg:p-8 flex flex-col justify-center order-1 lg:order-2">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-secondary-100 dark:bg-secondary-900/30 rounded-lg flex items-center justify-center mr-3">
                      <ChatBubbleLeftRightIcon className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">AI Trading Assistant</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    Experience conversational AI that understands financial markets. Get instant answers to investment questions, portfolio analysis, and personalized stock recommendations through natural language conversations.
                  </p>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-secondary-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Instant investment advice and market explanations</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-secondary-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">24/7 intelligent support with market expertise</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-secondary-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Natural language portfolio analysis and insights</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-secondary-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Contextual financial education and explanations</span>
                    </div>
                  </div>
                  <Link
                    to="/welth-ai-assistant"
                    className="inline-flex items-center px-4 py-2 bg-secondary-600 text-white text-sm font-medium rounded-lg hover:bg-secondary-700 transition-all duration-300 w-fit group-hover:bg-secondary-700 group-hover:shadow-lg"
                  >
                    Chat with WelthAI
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Strategy Feature */}
          <div className="mb-8">
            <div className="bg-white dark:bg-dark-300 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] group w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Text Content */}
                <div className="p-6 lg:p-8 flex flex-col justify-center">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mr-3">
                      <svg className="h-5 w-5 text-orange-600 dark:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Live Trading Strategies</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    Access professional-grade trading strategies with real-time performance tracking. Discover proven methodologies, automated execution, and comprehensive risk management for consistent returns.
                  </p>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Real-time strategy performance monitoring</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Professional trading algorithms and signals</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Automated risk management and position sizing</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Comprehensive performance analytics and reporting</span>
                    </div>
                  </div>
                  <a
                    href="https://strategy.welthwest.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-orange-600 text-white text-sm font-medium rounded-lg hover:bg-orange-700 transition-all duration-300 w-fit group-hover:bg-orange-700 group-hover:shadow-lg"
                  >
                    Explore Strategies
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>

                {/* Strategy Visual - Right Side */}
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-6 lg:p-8 flex items-center justify-center">
                  <div className="w-full max-w-md aspect-video bg-white dark:bg-dark-400 rounded-lg shadow-lg flex items-center justify-center">
                    <div className="text-center p-6">
                      <svg className="h-20 w-20 mx-auto mb-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Live Performance</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Real-time strategy tracking & execution</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Tools Suite Feature - Reverse Layout */}
          <div className="mb-8">
            <div className="bg-white dark:bg-dark-300 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] group w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* AI Tools Visual - Left Side */}
                <div className="bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-800/20 p-6 lg:p-8 flex items-center justify-center order-2 lg:order-1">
                  <div className="w-full max-w-md aspect-video bg-white dark:bg-dark-400 rounded-lg shadow-lg flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="flex justify-center space-x-2 mb-4">
                        <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                          <SparklesIcon className="h-4 w-4 text-white" />
                        </div>
                        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                          <ChatBubbleLeftRightIcon className="h-4 w-4 text-white" />
                        </div>
                        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                          <CpuChipIcon className="h-4 w-4 text-white" />
                        </div>
                      </div>
                      <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">AI-Powered Suite</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Advanced AI tools for modern trading</p>
                    </div>
                  </div>
                </div>

                {/* Text Content - Right Side */}
                <div className="p-6 lg:p-8 flex flex-col justify-center order-1 lg:order-2">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-3">
                      <CpuChipIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">AI Tools Suite</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    Harness the power of artificial intelligence with our comprehensive suite of AI tools. From daily market recaps to personal AI assistants and sentiment analysis, stay ahead of the market with cutting-edge technology.
                  </p>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Daily Market Recap using AI</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Personal AI Assistant for Trading</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Advanced Sentiment Analysis Bot</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></div>
                      <span className="text-gray-700 dark:text-gray-300">Real-time Market Intelligence</span>
                    </div>
                  </div>
                  <a
                    href="https://services.welthwest.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-all duration-300 w-fit group-hover:bg-purple-700 group-hover:shadow-lg"
                  >
                    Explore AI Tools
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trading Challenges We Solve Section */}
        <section className="mb-12 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">
              Trading Challenges We Solve
            </h2>
            <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Common trader problems that our AI intelligence platform addresses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* False Breakouts & Stop-Loss Hunts */}
            <div className="group bg-white dark:bg-dark-300 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-full -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.732 15.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-red-500 transition-colors">
                  False Breakouts & Stop-Loss Hunts
                </h3>
              </div>
            </div>

            {/* Information Overload & Slow Reaction */}
            <div className="group bg-white dark:bg-dark-300 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-blue-500 transition-colors">
                  Information Overload & Slow Reaction
                </h3>
              </div>
            </div>

            {/* Lack of Institutional-Grade Analytics */}
            <div className="group bg-white dark:bg-dark-300 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-green-500 transition-colors">
                  Lack of Institutional-Grade Analytics
                </h3>
              </div>
            </div>

            {/* Inconsistent Strategy Performance */}
            <div className="group bg-white dark:bg-dark-300 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-yellow-500 transition-colors">
                  Inconsistent Strategy Performance
                </h3>
              </div>
            </div>

            {/* Manual Backtesting Limitations */}
            <div className="group bg-white dark:bg-dark-300 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.871 4A17.926 17.926 0 003 12c0 2.874.673 5.59 1.871 8m14.13 0a17.926 17.926 0 001.87-8 17.926 17.926 0 00-1.87-8M9 9h1.246a1 1 0 01.961.725l1.586 5.55a1 1 0 00.961.725H15" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-indigo-500 transition-colors">
                  Manual Backtesting Limitations
                </h3>
              </div>
            </div>

            {/* Hidden Market Manipulation */}
            <div className="group bg-white dark:bg-dark-300 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-full -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-pink-500 transition-colors">
                  Hidden Market Manipulation
                </h3>
              </div>
            </div>

            {/* Static Risk Management */}
            <div className="group bg-white dark:bg-dark-300 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-cyan-500 transition-colors">
                  Static Risk Management
                </h3>
              </div>
            </div>

            {/* Steep Learning Curve */}
            <div className="group bg-white dark:bg-dark-300 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-full -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-emerald-500 transition-colors">
                  Steep Learning Curve
                </h3>
              </div>
            </div>
          </div>

          {/* Bottom accent */}
          <div className="flex justify-center mt-12">
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-primary-500 to-transparent rounded-full"></div>
          </div>
        </section>

        {/* Partners Section – Horizontal Auto-Scroll */}
        <section className="mb-12 overflow-hidden">
          <style>{`
            @keyframes partners-marquee {
              0%   { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .partners-marquee-track {
              animation: partners-marquee 28s linear infinite;
              display: flex;
              align-items: center;
              width: max-content;
            }
            .partners-marquee-track:hover {
              animation-play-state: paused;
            }
            .partners-scroller {
              -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
              mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
            }
          `}</style>

          {/* Section Header */}
          <div className="max-w-6xl mx-auto text-center mb-8 px-4">
            <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium mb-3">
              <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Partnerships
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500">
              Our Partners
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              Organisations we collaborate with to bring smarter financial intelligence to their ecosystems
            </p>
            <div className="flex justify-center mt-4">
              <div className="h-0.5 w-16 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full"></div>
            </div>
          </div>

          {/* Marquee scroller */}
          <div className="partners-scroller overflow-hidden py-3">
            <div className="partners-marquee-track gap-5 px-6">
              {/* Render 4 sets so it loops seamlessly (animate -50% = 2 sets) */}
              {[0, 1, 2, 3].map((setIdx) => (
                <React.Fragment key={setIdx}>

                  {/* ── BSG INFRA horizontal card ── */}
                  <div className="group relative flex-shrink-0 w-72">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl opacity-20 group-hover:opacity-50 blur transition-all duration-500"></div>
                    <div className="relative flex items-center gap-3 bg-white dark:bg-gray-900 rounded-xl p-3.5 border border-gray-200/60 dark:border-gray-700/60 shadow-sm">
                      {/* Logo icon */}
                      <div className="flex-shrink-0 w-11 h-11 rounded-xl p-0.5 bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md">
                        <div className="w-full h-full rounded-xl bg-white dark:bg-gray-900 flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                          </svg>
                        </div>
                      </div>
                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <h3 className="text-sm font-bold text-gray-900 dark:text-white truncate">BSG INFRA</h3>
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full text-[10px] font-semibold flex-shrink-0">
                            <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Partner
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">Construction &amp; Equipment Marketplace</p>
                      </div>
                    </div>
                  </div>

                  {/* ── Become a Partner card ── */}
                  <div className="flex-shrink-0 w-60">
                    <div className="flex items-center gap-3 bg-white/50 dark:bg-gray-900/40 rounded-xl p-3.5 border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-emerald-400 dark:hover:border-emerald-600 transition-all duration-300 group">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/30 transition-colors duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:text-emerald-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Become a Partner</p>
                        <Link to="/contact" className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline">
                          Get in touch →
                        </Link>
                      </div>
                    </div>
                  </div>

                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Insights — cross-link to news & blogs */}
        <section className="mb-12 max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-secondary-500 to-primary-500">
              Latest Market Insights
            </h2>
            <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              AI-powered analysis, expert blogs, and real-time market news
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="/news"
              className="group bg-white dark:bg-dark-300 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <CpuChipIcon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">
                News & Analysis
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                AI-generated market intelligence — sentiment analysis, impact scoring, and sector-wise deep dives on Indian equities.
              </p>
              <span className="text-sm font-semibold text-primary-500 group-hover:underline">
                Read Analysis →
              </span>
            </a>

            <a
              href="/blogs"
              className="group bg-white dark:bg-dark-300 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary-500 to-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <ChartBarIcon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-secondary-500 transition-colors">
                Expert Blogs
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Trading strategies, IPO analysis, mutual fund insights, and economy deep-dives from the WelthWest research team.
              </p>
              <span className="text-sm font-semibold text-secondary-500 group-hover:underline">
                Read Blogs →
              </span>
            </a>

            <a
              href="/news/live"
              className="group bg-white dark:bg-dark-300 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <RocketLaunchIcon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-500 transition-colors">
                Live Market Feed
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Real-time financial news from top sources — NSE, BSE, global markets, crypto, IPOs, and economic events.
              </p>
              <span className="text-sm font-semibold text-green-500 group-hover:underline">
                View Live Feed →
              </span>
            </a>
          </div>
        </section>

        {/* Testimonials Carousel Section */}
        <section className="mb-12 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
              What Our Users Say
            </h2>
            <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Real experiences from traders who trust WelthWest
            </p>
          </div>

          {/* Testimonial Carousel */}
          <div className="relative">
            {/* Main testimonial card */}
            <div className="bg-white dark:bg-dark-300 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 p-6 sm:p-8 md:p-12 min-h-[240px] sm:min-h-[280px] flex flex-col justify-center relative overflow-hidden">
              {/* Decorative quote icon */}
              <div className="absolute top-6 left-6 opacity-10">
                <svg className="w-16 h-16 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Testimonial content with fade animation */}
              <div className="relative z-10 transition-all duration-500 ease-in-out">
                <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-6 italic">
                  "{testimonials[currentTestimonial].text}"
                </p>

                {/* Category badge */}
                <div className="flex justify-center">
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 border border-primary-200 dark:border-primary-800">
                    <SparklesIcon className="h-4 w-4 text-primary-600 dark:text-primary-400 mr-2" />
                    <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
                      {testimonials[currentTestimonial].category}
                    </span>
                  </span>
                </div>
              </div>

              {/* Navigation arrows */}
              <button
                onClick={prevTestimonial}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-dark-400 shadow-lg border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-dark-500 transition-all duration-300 hover:scale-110"
                aria-label="Previous testimonial"
              >
                <ChevronLeftIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              </button>

              <button
                onClick={nextTestimonial}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-dark-400 shadow-lg border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-dark-500 transition-all duration-300 hover:scale-110"
                aria-label="Next testimonial"
              >
                <ChevronRightIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            {/* Dot indicators */}
            <div className="flex justify-center mt-8 gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`transition-all duration-300 rounded-full ${index === currentTestimonial
                      ? 'w-8 h-2 bg-gradient-to-r from-primary-500 to-secondary-500'
                      : 'w-2 h-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                    }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Bottom accent */}
          <div className="flex justify-center mt-12">
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-secondary-500 to-transparent rounded-full"></div>
          </div>
        </section>
      </div>

      {/* Quick Start Guide Modal */}
      <QuickStartGuide isOpen={isQuickStartOpen} onClose={() => setIsQuickStartOpen(false)} />

      {/* AI Assistant Widget */}
      <AssistantWidget isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />
    </div>
  );
};

export default HomePage; 
