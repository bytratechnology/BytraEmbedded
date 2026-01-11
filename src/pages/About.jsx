import { Link } from 'react-router-dom'

const About = () => {
  return (
    <section className="pt-32 pb-20 bg-white dark:bg-dark-900 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Về BytraEmbedded</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Chuyên gia hàng đầu trong lĩnh vực thiết kế mạch nhúng và IoT
            </p>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 lg:p-12 shadow-xl mb-8">
              <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
                Câu Chuyện Của Chúng Tôi
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                BytraEmbedded được thành lập với sứ mệnh mang đến những giải pháp nhúng chuyên nghiệp 
                và đáng tin cậy cho khách hàng. Với hơn 10 năm kinh nghiệm trong ngành, chúng tôi đã 
                hoàn thành hơn 25 dự án lớn nhỏ, từ các mạch điện tử đơn giản đến các hệ thống IoT phức tạp.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Đội ngũ của chúng tôi bao gồm các kỹ sư giàu kinh nghiệm, chuyên về thiết kế PCB, lập trình 
                firmware, phát triển web IoT và tích hợp hệ thống. Chúng tôi luôn cập nhật công nghệ mới nhất 
                và áp dụng các phương pháp tốt nhất trong ngành.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Chúng tôi chuyên về các lĩnh vực: Thiết kế mạch nhúng, Mạch Access Point WiFi, Hệ thống IoT, 
                Web IoT & Cloud Integration, Firmware Development, và các giải pháp tự động hóa công nghiệp. 
                Với phương châm "Chất lượng - Đáng tin cậy - Sáng tạo", chúng tôi cam kết mang đến giá trị 
                tốt nhất cho khách hàng.
              </p>
            </div>

            {/* Đội Ngũ & Kỹ Năng */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="glass-effect rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Đội Ngũ Chuyên Nghiệp</h3>
                <ul className="space-y-3">
                  <li className="flex items-start text-gray-600 dark:text-gray-300">
                    <svg className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Kỹ sư điện tử với 10+ năm kinh nghiệm</span>
                  </li>
                  <li className="flex items-start text-gray-600 dark:text-gray-300">
                    <svg className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Chuyên gia về thiết kế PCB và mạch nhúng</span>
                  </li>
                  <li className="flex items-start text-gray-600 dark:text-gray-300">
                    <svg className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Lập trình viên firmware và IoT chuyên nghiệp</span>
                  </li>
                  <li className="flex items-start text-gray-600 dark:text-gray-300">
                    <svg className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Chuyên gia tích hợp hệ thống và cloud</span>
                  </li>
                </ul>
              </div>
              <div className="glass-effect rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Kỹ Năng & Chuyên Môn</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-semibold">Thiết Kế PCB</span>
                      <span className="text-primary-600 dark:text-primary-400 font-semibold">95%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2">
                      <div className="bg-primary-600 dark:bg-primary-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-semibold">Firmware Development</span>
                      <span className="text-primary-600 dark:text-primary-400 font-semibold">90%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2">
                      <div className="bg-primary-600 dark:bg-primary-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-semibold">IoT & Cloud</span>
                      <span className="text-primary-600 dark:text-primary-400 font-semibold">88%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2">
                      <div className="bg-primary-600 dark:bg-primary-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-semibold">System Integration</span>
                      <span className="text-primary-600 dark:text-primary-400 font-semibold">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2">
                      <div className="bg-primary-600 dark:bg-primary-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quy Trình Làm Việc */}
            <div className="glass-effect rounded-2xl p-8 lg:p-12 shadow-xl mb-12">
              <h2 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">Quy Trình Làm Việc</h2>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-600 dark:bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">1</div>
                  <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Tư Vấn</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Phân tích yêu cầu và đề xuất giải pháp</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-600 dark:bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">2</div>
                  <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Thiết Kế</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Thiết kế chi tiết và lập kế hoạch</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-600 dark:bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">3</div>
                  <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Phát Triển</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Triển khai và phát triển dự án</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-600 dark:bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">4</div>
                  <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Bàn Giao</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Testing, bàn giao và hỗ trợ</p>
                </div>
              </div>
            </div>

            {/* Thành Tựu */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-xl">
                <div className="text-4xl font-bold mb-2">25+</div>
                <div className="text-primary-100">Dự Án Thành Công</div>
              </div>
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white shadow-xl">
                <div className="text-4xl font-bold mb-2">10+</div>
                <div className="text-primary-100">Năm Kinh Nghiệm</div>
              </div>
              <div className="bg-gradient-to-br from-primary-700 to-primary-800 rounded-2xl p-6 text-white shadow-xl">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-primary-100">Khách Hàng Hài Lòng</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="glass-effect rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">Tầm Nhìn</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Trở thành công ty hàng đầu về giải pháp nhúng và IoT tại Việt Nam, 
                  mang đến những sản phẩm chất lượng cao và dịch vụ xuất sắc.
                </p>
              </div>
              <div className="glass-effect rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">Sứ Mệnh</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Cung cấp các giải pháp nhúng chuyên nghiệp, đáng tin cậy và sáng tạo, 
                  giúp khách hàng đạt được mục tiêu kinh doanh của họ.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-700 rounded-2xl p-8 lg:p-12 text-white shadow-xl">
              <h2 className="text-3xl font-bold mb-6">Giá Trị Cốt Lõi</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-xl font-bold mb-2">Chất Lượng</h3>
                  <p className="text-white/90">Cam kết mang đến sản phẩm chất lượng cao nhất với tiêu chuẩn công nghiệp</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Đổi Mới</h3>
                  <p className="text-white/90">Luôn cập nhật và áp dụng công nghệ mới nhất, tiên tiến nhất</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Tin Cậy</h3>
                  <p className="text-white/90">Đối tác đáng tin cậy, chuyên nghiệp cho mọi dự án</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              Liên Hệ Với Chúng Tôi
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
