const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Về Chúng Tôi</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Đội ngũ chuyên gia với nhiều năm kinh nghiệm trong lĩnh vực điện tử nhúng
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-800">
                Chuyên Nghiệp • Đáng Tin Cậy • Sáng Tạo
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Chúng tôi chuyên thiết kế và phát triển các giải pháp nhúng từ mạch điện tử cơ bản 
                đến các hệ thống IoT phức tạp. Với kinh nghiệm sâu rộng trong nhiều lĩnh vực, 
                chúng tôi cam kết mang đến những sản phẩm chất lượng cao, đáp ứng mọi yêu cầu của khách hàng.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Từ thiết kế mạch AP, phát triển web IoT, đến tích hợp hệ thống nhúng hoàn chỉnh, 
                chúng tôi luôn đặt chất lượng và sự hài lòng của khách hàng lên hàng đầu.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold">
                  Mạch Nhúng
                </span>
                <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold">
                  IoT Solutions
                </span>
                <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold">
                  Web IoT
                </span>
                <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold">
                  Firmware
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white shadow-xl">
                <div className="text-3xl font-bold mb-2">50+</div>
                <div className="text-primary-100">Dự Án Thành Công</div>
              </div>
              <div className="bg-gradient-to-br from-primary-400 to-primary-500 rounded-2xl p-6 text-white shadow-xl">
                <div className="text-3xl font-bold mb-2">10+</div>
                <div className="text-primary-100">Năm Kinh Nghiệm</div>
              </div>
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-xl">
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="text-primary-100">Chất Lượng</div>
              </div>
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white shadow-xl">
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-primary-100">Hỗ Trợ</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
