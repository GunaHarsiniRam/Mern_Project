import { Link } from 'react-router-dom'

const Home = () => {
  const features = [
    {
      title: 'Ability-based Job Categories',
      description: 'Find jobs specifically designed for your unique abilities and skills.',
      icon: '🎯'
    },
    {
      title: 'Accessible Resume Builder',
      description: 'Create professional resumes with our fully accessible builder tool.',
      icon: '📄'
    },
    {
      title: 'Company Accessibility Rating',
      description: 'Discover companies committed to inclusive workplace practices.',
      icon: '⭐'
    },
    {
      title: 'Sign-language Support',
      description: 'Learn workplace sign language to enhance your communication skills.',
      icon: '🤟'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Equal Opportunities for Everyone
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            JobAccess is an inclusive job portal designed to connect talented individuals 
            with disabilities to meaningful employment opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/jobs" className="btn-primary bg-white text-primary hover:bg-gray-100">
              Find Jobs
            </Link>
            <Link to="/resume-builder" className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary">
              Build Resume
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Empowering Your Career Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform provides comprehensive tools and resources to help you succeed in your career.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1000+</div>
              <div className="text-gray-600">Active Job Listings</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-600">Inclusive Companies</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have found their dream jobs through our inclusive platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/jobs" className="btn-primary bg-white text-primary hover:bg-gray-100">
              Browse Jobs
            </Link>
            <Link to="/sign-language" className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary">
              Learn Sign Language
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home