const Projects = () => {
  const projects = [
    {
      title: 'Hệ Thống Giám Sát IoT',
      category: 'Web IoT',
      description: 'Hệ thống giám sát và điều khiển thiết bị qua web, tích hợp cảm biến nhiệt độ, độ ẩm và điều khiển từ xa.',
      technologies: ['ESP32', 'React', 'Node.js', 'MQTT'],
      image: '🌡️',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Mạch Access Point WiFi',
      category: 'Mạch AP',
      description: 'Thiết kế mạch Access Point tùy chỉnh với khả năng quản lý nhiều kết nối, bảo mật cao và hiệu năng ổn định.',
      technologies: ['ESP8266', 'WiFi', 'PCB Design', 'Firmware'],
      image: '📡',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Hệ Thống Điều Khiển Nhà Thông Minh',
      category: 'Smart Home',
      description: 'Giải pháp nhà thông minh tích hợp đèn, quạt, điều hòa với điều khiển qua app mobile và web.',
      technologies: ['Arduino', 'React Native', 'WebSocket', 'Cloud'],
      image: '🏠',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Mạch Điều Khiển Động Cơ',
      category: 'Mạch Nhúng',
      description: 'Thiết kế mạch điều khiển động cơ DC/Stepper với PID control, bảo vệ quá dòng và điều khiển tốc độ chính xác.',
      technologies: ['STM32', 'Motor Driver', 'PID Control', 'PCB'],
      image: '⚙️',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Hệ Thống Thu Thập Dữ Liệu',
      category: 'Data Acquisition',
      description: 'Hệ thống thu thập và phân tích dữ liệu từ nhiều cảm biến, lưu trữ cloud và hiển thị dashboard real-time.',
      technologies: ['Raspberry Pi', 'Python', 'InfluxDB', 'Grafana'],
      image: '📊',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      title: 'Mạch Điều Khiển LED Matrix',
      category: 'Display Control',
      description: 'Thiết kế mạch điều khiển LED matrix lớn với hiệu ứng động, điều khiển qua WiFi và ứng dụng mobile.',
      technologies: ['ESP32', 'LED Driver', 'Web App', 'Mobile App'],
      image: '💡',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Hệ Thống Bảo Mật IoT',
      category: 'Security',
      description: 'Giải pháp bảo mật cho thiết bị IoT với mã hóa end-to-end, authentication và monitoring bất thường.',
      technologies: ['TLS/SSL', 'OAuth2', 'Encryption', 'Monitoring'],
      image: '🔒',
      color: 'from-gray-700 to-gray-900'
    },
    {
      title: 'Mạch Điều Khiển Năng Lượng',
      category: 'Power Management',
      description: 'Thiết kế mạch quản lý năng lượng thông minh với solar charging, battery management và power monitoring.',
      technologies: ['Power IC', 'Battery Management', 'Solar Charger', 'Monitoring'],
      image: '🔋',
      color: 'from-teal-500 to-green-500'
    },
    {
      title: 'Gateway IoT Industrial',
      category: 'Industrial IoT',
      description: 'Gateway kết nối thiết bị công nghiệp với cloud, hỗ trợ nhiều protocol và tích hợp SCADA system.',
      technologies: ['Modbus', 'OPC-UA', 'Edge Computing', 'Cloud Integration'],
      image: '🏭',
      color: 'from-slate-600 to-slate-800'
    },
  ]

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Dự Án Nổi Bật</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Khám phá các dự án nhúng đa dạng từ mạch điện tử đến hệ thống IoT hoàn chỉnh
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg card-hover border border-gray-100"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center text-6xl relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                <div className="relative z-10">{project.image}</div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <button className="w-full py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-300">
                  Xem Chi Tiết
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Và nhiều dự án khác đang được phát triển...
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg shadow-lg hover:bg-primary-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            Liên Hệ Để Xem Thêm
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
