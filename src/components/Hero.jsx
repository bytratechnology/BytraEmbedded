import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image from Unsplash */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/80 to-purple-900/90 dark:from-dark-900/95 dark:via-dark-800/90 dark:to-dark-900/95"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full mix-blend-screen filter blur-3xl animate-float"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-400/20 rounded-full mix-blend-screen filter blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-8 left-1/2 w-80 h-80 bg-pink-400/20 rounded-full mix-blend-screen filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-5xl mx-auto animate-slide-up">
          <div className="inline-block mb-6 px-4 py-2 rounded-full glass-effect text-sm font-semibold text-primary-600 dark:text-primary-400 animate-fade-in">
            ✨ Chuyên Gia Hàng Đầu
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-shadow-lg">
            <span className="gradient-text-alt">Chuyên Gia</span>
            <br />
            <span className="text-white dark:text-gray-100">Mạch Nhúng & IoT</span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-100 dark:text-gray-200 mb-8 leading-relaxed text-shadow">
            Thiết kế và phát triển các giải pháp nhúng chuyên nghiệp
            <br />
            <span className="text-primary-300 dark:text-primary-400 font-semibold">
              Mạch AP • Web IoT • Hệ Thống Nhúng
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link
              to="/projects"
              className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold text-lg shadow-2xl hover:shadow-primary-500/50 transition-all duration-300 hover:-translate-y-1 hover:scale-105 relative overflow-hidden"
            >
              <span className="relative z-10">Xem Dự Án</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 glass-effect text-primary-600 dark:text-primary-400 rounded-xl font-semibold text-lg border-2 border-primary-500/50 dark:border-primary-400/50 hover:bg-primary-500/10 dark:hover:bg-primary-400/10 transition-all duration-300 hover:scale-105"
            >
              Liên Hệ Hợp Tác
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="glass-effect rounded-2xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">25+</div>
              <div className="text-gray-700 dark:text-gray-300 font-medium">Dự Án Hoàn Thành</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">10+</div>
              <div className="text-gray-700 dark:text-gray-300 font-medium">Năm Kinh Nghiệm</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">100%</div>
              <div className="text-gray-700 dark:text-gray-300 font-medium">Khách Hàng Hài Lòng</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-10 h-16 rounded-full border-2 border-white/50 dark:border-gray-400/50 flex justify-center p-2">
          <div className="w-2 h-2 bg-white/70 dark:bg-gray-400/70 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
