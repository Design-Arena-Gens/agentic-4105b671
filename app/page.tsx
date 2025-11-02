'use client';

import { useState } from 'react';
import { Sparkles, Github, Zap, Code, Rocket, MessageSquare, Database, Layout } from 'lucide-react';

export default function Home() {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'ai', content: string }>>([]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    setChatHistory([...chatHistory, { role: 'user', content: message }]);

    setTimeout(() => {
      setChatHistory(prev => [...prev, {
        role: 'ai',
        content: `I'll help you build that! I can create a ${message.toLowerCase().includes('landing') ? 'landing page' : message.toLowerCase().includes('blog') ? 'blog' : message.toLowerCase().includes('dashboard') ? 'dashboard' : 'web application'} with Next.js, React, and Tailwind CSS. Would you like me to start with the basic structure?`
      }]);
    }, 1000);

    setMessage('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Lovable
              </span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-gray-600 dark:text-gray-300 hover:text-purple-600 transition">Features</a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-purple-600 transition">Pricing</a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-purple-600 transition">Docs</a>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                Start Building
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-purple-100 dark:bg-purple-900/30 px-4 py-2 rounded-full mb-8">
            <Zap className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">AI-Powered Development</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Build for the web<br />20x faster
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
            Chat with AI to build websites, apps, and prototypes. From idea to deployment in minutes, not weeks.
          </p>

          {/* Chat Interface */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 max-w-3xl mx-auto mb-12">
            <div className="h-64 overflow-y-auto mb-4 space-y-4">
              {chatHistory.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <div className="text-center">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Start chatting to build your project</p>
                  </div>
                </div>
              ) : (
                chatHistory.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Describe what you want to build..."
                className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
              <button
                onClick={handleSendMessage}
                className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition flex items-center space-x-2"
              >
                <span>Send</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-2">
              <Code className="w-4 h-4" />
              <span>No coding required</span>
            </div>
            <div className="flex items-center space-x-2">
              <Rocket className="w-4 h-4" />
              <span>One-click deployment</span>
            </div>
            <div className="flex items-center space-x-2">
              <Github className="w-4 h-4" />
              <span>GitHub integration</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Everything you need to build</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">Powerful features to accelerate your development</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<MessageSquare className="w-8 h-8" />}
            title="AI Chat Interface"
            description="Describe what you want in plain English and watch as AI builds it for you"
          />
          <FeatureCard
            icon={<Code className="w-8 h-8" />}
            title="Next.js & React"
            description="Modern tech stack with Next.js, React, and Tailwind CSS for production-ready apps"
          />
          <FeatureCard
            icon={<Database className="w-8 h-8" />}
            title="Supabase Integration"
            description="Built-in database and authentication with Supabase"
          />
          <FeatureCard
            icon={<Github className="w-8 h-8" />}
            title="GitHub Sync"
            description="Automatically sync your code to GitHub for version control"
          />
          <FeatureCard
            icon={<Rocket className="w-8 h-8" />}
            title="Instant Deployment"
            description="Deploy your app with one click to production"
          />
          <FeatureCard
            icon={<Layout className="w-8 h-8" />}
            title="Multiple Project Types"
            description="Build landing pages, blogs, dashboards, SaaS apps, and more"
          />
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="container mx-auto px-4 py-20 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 rounded-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What can you build?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">From simple websites to complex applications</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <UseCaseCard title="Landing Pages" description="Convert visitors with beautiful, responsive landing pages" />
          <UseCaseCard title="Blogs" description="Share your thoughts with a custom blog platform" />
          <UseCaseCard title="Dashboards" description="Visualize data with interactive dashboards" />
          <UseCaseCard title="SaaS Apps" description="Build full-featured SaaS applications" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to build 20x faster?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Start creating your next project with AI assistance today
          </p>
          <button className="px-8 py-4 bg-purple-600 text-white text-lg rounded-xl hover:bg-purple-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Start Building for Free
          </button>
          <p className="mt-4 text-sm text-gray-500">No credit card required • Daily free credits included</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <span className="text-xl font-bold">Lovable</span>
            </div>
            <div className="flex space-x-6 text-sm text-gray-600 dark:text-gray-400">
              <a href="#" className="hover:text-purple-600 transition">Privacy</a>
              <a href="#" className="hover:text-purple-600 transition">Terms</a>
              <a href="#" className="hover:text-purple-600 transition">Contact</a>
            </div>
          </div>
          <div className="text-center mt-8 text-sm text-gray-500">
            © 2024 Lovable. Build for the web 20x faster.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-600 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  );
}

function UseCaseCard({ title, description }: { title: string, description: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  );
}
