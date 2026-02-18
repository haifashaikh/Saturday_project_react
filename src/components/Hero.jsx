export function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4 sm:py-32">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Welcome to Our Modern Product
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-8 text-blue-100">
          Experience excellence with cutting-edge technology and stunning design
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-100 transition-colors duration-200 transform hover:scale-105">
            Get Started
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-200 transform hover:scale-105">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
