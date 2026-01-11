const Projects = () => {
  const projects = [
    {
      title: 'Hệ Thống Giám Sát IoT',
      category: 'Web IoT',
      description: 'Hệ thống giám sát và điều khiển thiết bị qua web, tích hợp cảm biến nhiệt độ, độ ẩm và điều khiển từ xa.',
      technologies: ['ESP32', 'React', 'Node.js', 'MQTT'],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Mạch Access Point WiFi',
      category: 'Mạch AP',
      description: 'Thiết kế mạch Access Point tùy chỉnh với khả năng quản lý nhiều kết nối, bảo mật cao và hiệu năng ổn định.',
      technologies: ['ESP8266', 'WiFi', 'PCB Design', 'Firmware'],
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Hệ Thống Điều Khiển Nhà Thông Minh',
      category: 'Smart Home',
      description: 'Giải pháp nhà thông minh tích hợp đèn, quạt, điều hòa với điều khiển qua app mobile và web.',
      technologies: ['Arduino', 'React Native', 'WebSocket', 'Cloud'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Mạch Điều Khiển Động Cơ',
      category: 'Mạch Nhúng',
      description: 'Thiết kế mạch điều khiển động cơ DC/Stepper với PID control, bảo vệ quá dòng và điều khiển tốc độ chính xác.',
      technologies: ['STM32', 'Motor Driver', 'PID Control', 'PCB'],
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Hệ Thống Thu Thập Dữ Liệu',
      category: 'Data Acquisition',
      description: 'Hệ thống thu thập và phân tích dữ liệu từ nhiều cảm biến, lưu trữ cloud và hiển thị dashboard real-time.',
      technologies: ['Raspberry Pi', 'Python', 'InfluxDB', 'Grafana'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      title: 'Mạch Điều Khiển LED Matrix',
      category: 'Display Control',
      description: 'Thiết kế mạch điều khiển LED matrix lớn với hiệu ứng động, điều khiển qua WiFi và ứng dụng mobile.',
      technologies: ['ESP32', 'LED Driver', 'Web App', 'Mobile App'],
      image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Hệ Thống Bảo Mật IoT',
      category: 'Security',
      description: 'Giải pháp bảo mật cho thiết bị IoT với mã hóa end-to-end, authentication và monitoring bất thường.',
      technologies: ['TLS/SSL', 'OAuth2', 'Encryption', 'Monitoring'],
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-gray-700 to-gray-900'
    },
    {
      title: 'Mạch Điều Khiển Năng Lượng',
      category: 'Power Management',
      description: 'Thiết kế mạch quản lý năng lượng thông minh với solar charging, battery management và power monitoring.',
      technologies: ['Power IC', 'Battery Management', 'Solar Charger', 'Monitoring'],
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-teal-500 to-green-500'
    },
    {
      title: 'Gateway IoT Industrial',
      category: 'Industrial IoT',
      description: 'Gateway kết nối thiết bị công nghiệp với cloud, hỗ trợ nhiều protocol và tích hợp SCADA system.',
      technologies: ['Modbus', 'OPC-UA', 'Edge Computing', 'Cloud Integration'],
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-slate-600 to-slate-800'
    },
  ]

  return (
    <section id="projects" className="py-20 bg-white dark:bg-dark-900 transition-colors duration-300 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)'
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">Dự Án Nổi Bật</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Khám phá các dự án nhúng đa dạng từ mạch điện tử đến hệ thống IoT hoàn chỉnh
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group glass-effect rounded-2xl overflow-hidden shadow-xl card-hover border border-gray-200/50 dark:border-dark-700/50 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/70 transition-colors duration-300"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 glass-effect text-white dark:text-gray-100 rounded-full text-sm font-semibold backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 rounded-md text-sm hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <button className="w-full py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-lg font-semibold hover:from-primary-700 hover:to-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  Xem Chi Tiết
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-slide-up">
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
            Và nhiều dự án khác đang được phát triển...
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl hover:shadow-primary-500/50 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
          >
            Liên Hệ Để Xem Thêm
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
