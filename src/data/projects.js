export const projectsData = [
  {
    id: 1,
    title: 'Hệ Thống Giám Sát IoT',
    category: 'Web IoT',
    description: 'Hệ thống giám sát và điều khiển thiết bị qua web, tích hợp cảm biến nhiệt độ, độ ẩm và điều khiển từ xa.',
    fullDescription: 'Hệ thống IoT hoàn chỉnh với khả năng giám sát real-time, điều khiển từ xa qua web và mobile app. Tích hợp nhiều loại cảm biến, hỗ trợ cảnh báo tự động và báo cáo chi tiết.',
    technologies: ['ESP32', 'React', 'Node.js', 'MQTT', 'MongoDB', 'WebSocket'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Công ty ABC',
    duration: '4 tháng',
    status: 'Hoàn Thành',
    features: [
      'Giám sát real-time qua web dashboard',
      'Điều khiển thiết bị từ xa',
      'Cảnh báo tự động qua email/SMS',
      'Báo cáo và phân tích dữ liệu',
      'Mobile app cho iOS và Android',
      'Bảo mật cao với mã hóa end-to-end'
    ]
  },
  {
    id: 2,
    title: 'Mạch Access Point WiFi',
    category: 'Mạch AP',
    description: 'Thiết kế mạch Access Point tùy chỉnh với khả năng quản lý nhiều kết nối, bảo mật cao và hiệu năng ổn định.',
    fullDescription: 'Mạch Access Point WiFi chuyên nghiệp với khả năng quản lý lên đến 50 kết nối đồng thời. Hỗ trợ các chuẩn bảo mật WPA3, QoS, và quản lý băng thông thông minh.',
    technologies: ['ESP8266', 'WiFi', 'PCB Design', 'Firmware', 'C/C++'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Startup XYZ',
    duration: '2 tháng',
    status: 'Hoàn Thành',
    features: [
      'Hỗ trợ 50+ kết nối đồng thời',
      'Bảo mật WPA3',
      'Quản lý QoS và băng thông',
      'Web interface quản lý',
      'Firmware update OTA',
      'Monitoring và logging'
    ]
  },
  {
    id: 3,
    title: 'Hệ Thống Điều Khiển Nhà Thông Minh',
    category: 'Smart Home',
    description: 'Giải pháp nhà thông minh tích hợp đèn, quạt, điều hòa với điều khiển qua app mobile và web.',
    fullDescription: 'Hệ thống nhà thông minh toàn diện với khả năng điều khiển tất cả thiết bị trong nhà. Hỗ trợ voice control, automation, và tích hợp với các nền tảng phổ biến như Google Home, Alexa.',
    technologies: ['Arduino', 'React Native', 'WebSocket', 'Cloud', 'MQTT', 'Raspberry Pi'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Khách hàng cá nhân',
    duration: '3 tháng',
    status: 'Hoàn Thành',
    features: [
      'Điều khiển đèn, quạt, điều hòa',
      'Voice control với Google/Alexa',
      'Automation và scheduling',
      'Mobile app đa nền tảng',
      'Web dashboard',
      'Energy monitoring'
    ]
  },
  {
    id: 4,
    title: 'Mạch Điều Khiển Động Cơ',
    category: 'Mạch Nhúng',
    description: 'Thiết kế mạch điều khiển động cơ DC/Stepper với PID control, bảo vệ quá dòng và điều khiển tốc độ chính xác.',
    fullDescription: 'Mạch điều khiển động cơ chuyên nghiệp với PID control loop, bảo vệ quá dòng, quá nhiệt, và điều khiển tốc độ chính xác. Hỗ trợ nhiều loại động cơ DC và Stepper.',
    technologies: ['STM32', 'Motor Driver', 'PID Control', 'PCB', 'C/C++'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Công ty Sản Xuất',
    duration: '2.5 tháng',
    status: 'Hoàn Thành',
    features: [
      'PID control chính xác',
      'Bảo vệ quá dòng và quá nhiệt',
      'Điều khiển tốc độ mượt mà',
      'Hỗ trợ nhiều loại động cơ',
      'Interface RS485/Modbus',
      'Monitoring và diagnostics'
    ]
  },
  {
    id: 5,
    title: 'Hệ Thống Thu Thập Dữ Liệu',
    category: 'Data Acquisition',
    description: 'Hệ thống thu thập và phân tích dữ liệu từ nhiều cảm biến, lưu trữ cloud và hiển thị dashboard real-time.',
    fullDescription: 'Hệ thống DAQ công nghiệp với khả năng thu thập dữ liệu từ hàng trăm cảm biến, xử lý real-time, và lưu trữ lâu dài. Dashboard với visualization mạnh mẽ.',
    technologies: ['Raspberry Pi', 'Python', 'InfluxDB', 'Grafana', 'MQTT', 'Docker'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Nhà Máy Sản Xuất',
    duration: '5 tháng',
    status: 'Hoàn Thành',
    features: [
      'Thu thập từ 100+ cảm biến',
      'Xử lý real-time',
      'Lưu trữ time-series database',
      'Dashboard với Grafana',
      'Alerting và notification',
      'Data export và reporting'
    ]
  },
  {
    id: 6,
    title: 'Mạch Điều Khiển LED Matrix',
    category: 'Display Control',
    description: 'Thiết kế mạch điều khiển LED matrix lớn với hiệu ứng động, điều khiển qua WiFi và ứng dụng mobile.',
    fullDescription: 'Hệ thống điều khiển LED matrix lớn với độ phân giải cao, hỗ trợ nhiều hiệu ứng động, điều khiển từ xa qua WiFi, và ứng dụng mobile để quản lý nội dung.',
    technologies: ['ESP32', 'LED Driver', 'Web App', 'Mobile App', 'WiFi'],
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Quảng Cáo Ngoài Trời',
    duration: '3 tháng',
    status: 'Hoàn Thành',
    features: [
      'Độ phân giải cao',
      'Nhiều hiệu ứng động',
      'Điều khiển qua WiFi',
      'Mobile app quản lý',
      'Scheduling tự động',
      'Remote update content'
    ]
  },
  {
    id: 7,
    title: 'Hệ Thống Bảo Mật IoT',
    category: 'Security',
    description: 'Giải pháp bảo mật cho thiết bị IoT với mã hóa end-to-end, authentication và monitoring bất thường.',
    fullDescription: 'Hệ thống bảo mật toàn diện cho IoT với mã hóa TLS/SSL, OAuth2 authentication, intrusion detection, và monitoring bất thường. Bảo vệ thiết bị khỏi các cuộc tấn công.',
    technologies: ['TLS/SSL', 'OAuth2', 'Encryption', 'Monitoring', 'Python', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Công ty Bảo Mật',
    duration: '4 tháng',
    status: 'Hoàn Thành',
    features: [
      'Mã hóa end-to-end',
      'OAuth2 authentication',
      'Intrusion detection',
      'Threat monitoring',
      'Security logging',
      'Automated response'
    ]
  },
  {
    id: 8,
    title: 'Mạch Điều Khiển Năng Lượng',
    category: 'Power Management',
    description: 'Thiết kế mạch quản lý năng lượng thông minh với solar charging, battery management và power monitoring.',
    fullDescription: 'Hệ thống quản lý năng lượng thông minh với solar charging, battery management system (BMS), power monitoring, và tối ưu hóa tiêu thụ năng lượng.',
    technologies: ['Power IC', 'Battery Management', 'Solar Charger', 'Monitoring', 'PCB'],
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Dự Án Năng Lượng',
    duration: '3.5 tháng',
    status: 'Hoàn Thành',
    features: [
      'Solar charging controller',
      'Battery management system',
      'Power monitoring',
      'Energy optimization',
      'Load management',
      'Remote monitoring'
    ]
  },
  {
    id: 9,
    title: 'Gateway IoT Industrial',
    category: 'Industrial IoT',
    description: 'Gateway kết nối thiết bị công nghiệp với cloud, hỗ trợ nhiều protocol và tích hợp SCADA system.',
    fullDescription: 'Industrial IoT Gateway với khả năng kết nối nhiều thiết bị công nghiệp, hỗ trợ các protocol Modbus, OPC-UA, MQTT, và tích hợp với hệ thống SCADA hiện có.',
    technologies: ['Modbus', 'OPC-UA', 'Edge Computing', 'Cloud Integration', 'Linux'],
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Nhà Máy Công Nghiệp',
    duration: '6 tháng',
    status: 'Hoàn Thành',
    features: [
      'Multi-protocol support',
      'Edge computing',
      'SCADA integration',
      'Cloud connectivity',
      'Data preprocessing',
      'Remote management'
    ]
  },
  {
    id: 10,
    title: 'Hệ Thống Đo Lường Tự Động',
    category: 'Measurement',
    description: 'Hệ thống đo lường tự động với độ chính xác cao, tích hợp nhiều loại cảm biến và báo cáo tự động.',
    fullDescription: 'Hệ thống đo lường công nghiệp với độ chính xác cao, hỗ trợ nhiều loại cảm biến, calibration tự động, và báo cáo chi tiết.',
    technologies: ['STM32', 'Sensors', 'ADC', 'Calibration', 'Python'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Phòng Thí Nghiệm',
    duration: '2 tháng',
    status: 'Hoàn Thành',
    features: [
      'Độ chính xác cao',
      'Multi-sensor support',
      'Auto calibration',
      'Data logging',
      'Report generation',
      'Remote access'
    ]
  },
  {
    id: 11,
    title: 'Mạch Điều Khiển Nhiệt Độ',
    category: 'Control System',
    description: 'Hệ thống điều khiển nhiệt độ chính xác với PID control, hỗ trợ nhiều zone và monitoring real-time.',
    fullDescription: 'Hệ thống điều khiển nhiệt độ công nghiệp với PID control chính xác, hỗ trợ nhiều zone độc lập, và monitoring real-time qua web.',
    technologies: ['Arduino', 'PID Control', 'Temperature Sensors', 'Web Interface'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Nhà Máy Sản Xuất',
    duration: '2.5 tháng',
    status: 'Hoàn Thành',
    features: [
      'PID control chính xác',
      'Multi-zone support',
      'Real-time monitoring',
      'Web interface',
      'Alarm system',
      'Data logging'
    ]
  },
  {
    id: 12,
    title: 'Hệ Thống RFID Tracking',
    category: 'Tracking',
    description: 'Hệ thống theo dõi và quản lý tài sản sử dụng RFID với real-time tracking và báo cáo chi tiết.',
    fullDescription: 'Hệ thống tracking tài sản với RFID technology, real-time location tracking, inventory management, và báo cáo chi tiết.',
    technologies: ['RFID Reader', 'Raspberry Pi', 'Database', 'Web App'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Kho Bãi',
    duration: '3 tháng',
    status: 'Hoàn Thành',
    features: [
      'RFID tracking',
      'Real-time location',
      'Inventory management',
      'Web dashboard',
      'Report generation',
      'Mobile app'
    ]
  },
  {
    id: 13,
    title: 'Mạch Điều Khiển Servo',
    category: 'Robotics',
    description: 'Mạch điều khiển servo motor với độ chính xác cao, hỗ trợ nhiều servo và điều khiển từ xa.',
    fullDescription: 'Hệ thống điều khiển servo motor chuyên nghiệp với độ chính xác cao, hỗ trợ điều khiển nhiều servo đồng thời, và interface điều khiển từ xa.',
    technologies: ['STM32', 'Servo Controller', 'PWM', 'Communication Protocol'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Dự Án Robot',
    duration: '2 tháng',
    status: 'Hoàn Thành',
    features: [
      'Độ chính xác cao',
      'Multi-servo control',
      'Smooth movement',
      'Remote control',
      'Position feedback',
      'Safety features'
    ]
  },
  {
    id: 14,
    title: 'Hệ Thống Điều Khiển Thủy Lực',
    category: 'Industrial',
    description: 'Hệ thống điều khiển thủy lực công nghiệp với độ chính xác cao và an toàn tuyệt đối.',
    fullDescription: 'Hệ thống điều khiển thủy lực công nghiệp với valve control, pressure monitoring, và safety systems đảm bảo an toàn tuyệt đối.',
    technologies: ['PLC', 'Hydraulic Valves', 'Pressure Sensors', 'Safety Systems'],
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Nhà Máy Công Nghiệp',
    duration: '5 tháng',
    status: 'Hoàn Thành',
    features: [
      'Precise control',
      'Pressure monitoring',
      'Safety systems',
      'Emergency stop',
      'Data logging',
      'Remote monitoring'
    ]
  },
  {
    id: 15,
    title: 'Mạch Điều Khiển Relay',
    category: 'Control System',
    description: 'Mạch điều khiển relay thông minh với khả năng điều khiển nhiều relay, scheduling và monitoring.',
    fullDescription: 'Hệ thống điều khiển relay thông minh với khả năng điều khiển nhiều relay độc lập, scheduling tự động, và monitoring trạng thái real-time.',
    technologies: ['Microcontroller', 'Relay Modules', 'Scheduling', 'Web Interface'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Tự Động Hóa',
    duration: '1.5 tháng',
    status: 'Hoàn Thành',
    features: [
      'Multi-relay control',
      'Scheduling',
      'Real-time monitoring',
      'Web interface',
      'Remote control',
      'Status feedback'
    ]
  },
  {
    id: 16,
    title: 'Hệ Thống Điều Khiển Ánh Sáng',
    category: 'Smart Home',
    description: 'Hệ thống điều khiển ánh sáng thông minh với dimming, color control và automation.',
    fullDescription: 'Hệ thống điều khiển ánh sáng thông minh với khả năng dimming, color control, scheduling, và tích hợp với các hệ thống smart home khác.',
    technologies: ['ESP32', 'LED Drivers', 'PWM', 'Zigbee', 'Home Automation'],
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Smart Home',
    duration: '2 tháng',
    status: 'Hoàn Thành',
    features: [
      'Dimming control',
      'Color control',
      'Scheduling',
      'Scene modes',
      'Voice control',
      'Energy saving'
    ]
  },
  {
    id: 17,
    title: 'Mạch Điều Khiển Bơm',
    category: 'Industrial',
    description: 'Hệ thống điều khiển bơm tự động với flow control, pressure monitoring và bảo vệ.',
    fullDescription: 'Hệ thống điều khiển bơm công nghiệp với flow control, pressure monitoring, level sensing, và các tính năng bảo vệ an toàn.',
    technologies: ['PLC', 'Flow Sensors', 'Pressure Sensors', 'VFD'],
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Nhà Máy Nước',
    duration: '4 tháng',
    status: 'Hoàn Thành',
    features: [
      'Flow control',
      'Pressure monitoring',
      'Level sensing',
      'Auto start/stop',
      'Protection systems',
      'Remote monitoring'
    ]
  },
  {
    id: 18,
    title: 'Hệ Thống Điều Khiển Cửa Tự Động',
    category: 'Automation',
    description: 'Hệ thống điều khiển cửa tự động với access control, safety sensors và remote control.',
    fullDescription: 'Hệ thống cửa tự động thông minh với access control, safety sensors, remote control, và tích hợp với hệ thống bảo mật.',
    technologies: ['Microcontroller', 'Motor Control', 'Access Control', 'Sensors'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Tòa Nhà Văn Phòng',
    duration: '2.5 tháng',
    status: 'Hoàn Thành',
    features: [
      'Auto open/close',
      'Access control',
      'Safety sensors',
      'Remote control',
      'Scheduling',
      'Security integration'
    ]
  },
  {
    id: 19,
    title: 'Mạch Điều Khiển Quạt',
    category: 'Control System',
    description: 'Hệ thống điều khiển quạt thông minh với speed control, temperature sensing và automation.',
    fullDescription: 'Hệ thống điều khiển quạt với speed control, temperature-based automation, scheduling, và energy monitoring.',
    technologies: ['ESP32', 'Fan Control', 'Temperature Sensors', 'PWM'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'HVAC System',
    duration: '1.5 tháng',
    status: 'Hoàn Thành',
    features: [
      'Speed control',
      'Temperature-based control',
      'Scheduling',
      'Energy monitoring',
      'Remote control',
      'Auto mode'
    ]
  },
  {
    id: 20,
    title: 'Hệ Thống Điều Khiển Camera',
    category: 'Security',
    description: 'Hệ thống điều khiển camera IP với PTZ control, recording và remote access.',
    fullDescription: 'Hệ thống camera IP với PTZ control, motion detection, recording, và remote access qua web và mobile app.',
    technologies: ['Raspberry Pi', 'Camera Modules', 'Video Streaming', 'Web Interface'],
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'An Ninh',
    duration: '3 tháng',
    status: 'Hoàn Thành',
    features: [
      'PTZ control',
      'Motion detection',
      'Recording',
      'Remote access',
      'Mobile app',
      'Cloud storage'
    ]
  },
  {
    id: 21,
    title: 'Mạch Điều Khiển Valve',
    category: 'Industrial',
    description: 'Hệ thống điều khiển valve tự động với position feedback và flow control.',
    fullDescription: 'Hệ thống điều khiển valve công nghiệp với position feedback, flow control, và tích hợp với hệ thống SCADA.',
    technologies: ['PLC', 'Valve Actuators', 'Position Sensors', 'Modbus'],
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Nhà Máy Hóa Chất',
    duration: '3.5 tháng',
    status: 'Hoàn Thành',
    features: [
      'Position control',
      'Flow control',
      'Position feedback',
      'SCADA integration',
      'Safety interlocks',
      'Remote control'
    ]
  },
  {
    id: 22,
    title: 'Hệ Thống Điều Khiển Conveyor',
    category: 'Industrial',
    description: 'Hệ thống điều khiển băng tải tự động với speed control, safety và monitoring.',
    fullDescription: 'Hệ thống điều khiển băng tải công nghiệp với speed control, safety systems, load monitoring, và tích hợp với hệ thống sản xuất.',
    technologies: ['PLC', 'VFD', 'Safety Systems', 'Sensors'],
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Nhà Máy Sản Xuất',
    duration: '4 tháng',
    status: 'Hoàn Thành',
    features: [
      'Speed control',
      'Safety systems',
      'Load monitoring',
      'Production integration',
      'Remote monitoring',
      'Data logging'
    ]
  },
  {
    id: 23,
    title: 'Mạch Điều Khiển LCD Display',
    category: 'Display Control',
    description: 'Hệ thống điều khiển LCD display với content management và remote update.',
    fullDescription: 'Hệ thống điều khiển LCD display với content management system, remote update, scheduling, và multi-zone support.',
    technologies: ['ESP32', 'LCD Controllers', 'Content Management', 'WiFi'],
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Digital Signage',
    duration: '2 tháng',
    status: 'Hoàn Thành',
    features: [
      'Content management',
      'Remote update',
      'Scheduling',
      'Multi-zone support',
      'Media playback',
      'Analytics'
    ]
  },
  {
    id: 24,
    title: 'Hệ Thống Điều Khiển HVAC',
    category: 'HVAC',
    description: 'Hệ thống điều khiển HVAC thông minh với temperature control, energy optimization.',
    fullDescription: 'Hệ thống điều khiển HVAC với temperature control, humidity control, energy optimization, và scheduling thông minh.',
    technologies: ['PLC', 'Temperature Control', 'Energy Management', 'Building Automation'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Tòa Nhà Thương Mại',
    duration: '5 tháng',
    status: 'Hoàn Thành',
    features: [
      'Temperature control',
      'Humidity control',
      'Energy optimization',
      'Scheduling',
      'Zone control',
      'Remote monitoring'
    ]
  },
  {
    id: 25,
    title: 'Mạch Điều Khiển Solenoid',
    category: 'Control System',
    description: 'Hệ thống điều khiển solenoid valve với timing control và monitoring.',
    fullDescription: 'Hệ thống điều khiển solenoid valve với precise timing control, status monitoring, và safety features.',
    technologies: ['Microcontroller', 'Solenoid Drivers', 'Timing Control', 'Monitoring'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    client: 'Tự Động Hóa',
    duration: '1.5 tháng',
    status: 'Hoàn Thành',
    features: [
      'Timing control',
      'Status monitoring',
      'Safety features',
      'Multi-valve control',
      'Remote control',
      'Data logging'
    ]
  }
]
