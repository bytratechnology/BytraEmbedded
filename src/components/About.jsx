const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-900 transition-colors duration-300 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)'
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="gradient-text">Về Chúng Tôi</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Đội ngũ chuyên gia với nhiều năm kinh nghiệm trong lĩnh vực điện tử nhúng
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                Chuyên Nghiệp • Đáng Tin Cậy • Sáng Tạo
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Chúng tôi chuyên thiết kế và phát triển các giải pháp nhúng từ mạch điện tử cơ bản 
                đến các hệ thống IoT phức tạp. Với kinh nghiệm sâu rộng trong nhiều lĩnh vực, 
                chúng tôi cam kết mang đến những sản phẩm chất lượng cao, đáp ứng mọi yêu cầu của khách hàng.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Từ thiết kế mạch AP, phát triển web IoT, đến tích hợp hệ thống nhúng hoàn chỉnh, 
                chúng tôi luôn đặt chất lượng và sự hài lòng của khách hàng lên hàng đầu.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full font-semibold hover:scale-110 transition-transform duration-300">
                  Mạch Nhúng
                </span>
                <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full font-semibold hover:scale-110 transition-transform duration-300">
                  IoT Solutions
                </span>
                <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full font-semibold hover:scale-110 transition-transform duration-300">
                  Web IoT
                </span>
                <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full font-semibold hover:scale-110 transition-transform duration-300">
                  Firmware
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group">
                <div className="text-3xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">50+</div>
                <div className="text-primary-100">Dự Án Thành Công</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group">
                <div className="text-3xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">10+</div>
                <div className="text-purple-100">Năm Kinh Nghiệm</div>
              </div>
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group">
                <div className="text-3xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">100%</div>
                <div className="text-primary-100">Chất Lượng</div>
              </div>
              <div className="bg-gradient-to-br from-indigo-500 to-primary-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group">
                <div className="text-3xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">24/7</div>
                <div className="text-indigo-100">Hỗ Trợ</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
