import { Link } from 'react-router-dom'
import Services from '../components/Services'

const ServicesPage = () => {
  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-gray-50 dark:from-dark-900 dark:to-dark-800 transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Dịch Vụ Của Chúng Tôi</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Giải pháp toàn diện cho mọi nhu cầu về mạch nhúng và IoT
            </p>
          </div>
        </div>
      </section>
      <Services />
      
      {/* Thông Tin Bổ Sung */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-dark-800 dark:to-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-gray-100">
                Tại Sao Chọn Chúng Tôi?
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="glass-effect rounded-2xl p-6 shadow-xl text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-100">Chất Lượng Đảm Bảo</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Tất cả sản phẩm đều được test kỹ lưỡng trước khi bàn giao, đảm bảo chất lượng và độ tin cậy cao nhất.
                </p>
              </div>
              <div className="glass-effect rounded-2xl p-6 shadow-xl text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-100">Giao Hàng Đúng Hạn</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Cam kết giao hàng đúng tiến độ, luôn đặt lợi ích khách hàng lên hàng đầu.
                </p>
              </div>
              <div className="glass-effect rounded-2xl p-6 shadow-xl text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-100">Hỗ Trợ 24/7</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Đội ngũ hỗ trợ kỹ thuật luôn sẵn sàng hỗ trợ bạn mọi lúc, mọi nơi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-100">
              Sẵn Sàng Bắt Đầu Dự Án Của Bạn?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Hãy liên hệ với chúng tôi để thảo luận về nhu cầu của bạn và nhận báo giá miễn phí
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-block px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                Liên Hệ Ngay
              </Link>
              <a
                href="mailto:kiendt.electronics@gmail.com"
                className="inline-block px-8 py-4 glass-effect text-primary-600 dark:text-primary-400 rounded-xl font-semibold text-lg border-2 border-primary-500/50 dark:border-primary-400/50 hover:bg-primary-500/10 dark:hover:bg-primary-400/10 transition-all duration-300"
              >
                Gửi Email
              </a>
            </div>
            <div className="mt-8 text-gray-600 dark:text-gray-300">
              <p className="mb-2">📧 Email: <a href="mailto:kiendt.electronics@gmail.com" className="text-primary-600 dark:text-primary-400 hover:underline">kiendt.electronics@gmail.com</a></p>
              <p>📞 Điện thoại: <a href="tel:0968384643" className="text-primary-600 dark:text-primary-400 hover:underline">0968384643</a></p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ServicesPage
