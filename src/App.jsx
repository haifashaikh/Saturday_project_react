import { Hero } from './components/Hero'
import { FeatureCard } from './components/FeatureCard'
import './index.css'

function App() {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Experience blazing fast performance with our optimized platform'
    },
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Stunning and modern design that captivates your audience'
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 99.9% uptime guarantee'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      
      <section className="py-16 px-4 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
            Why Choose Us
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Discover the features that make us stand out
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-600 text-white py-16 px-4 sm:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg sm:text-xl mb-8 text-blue-100">
            Join thousands of satisfied customers today
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-100 transition-colors duration-200 transform hover:scale-105">
            Start Your Free Trial
          </button>
        </div>
      </section>

      <footer className="bg-gray-800 text-gray-300 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 Modern Product. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
