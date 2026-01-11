import { useParams, Link } from 'react-router-dom'
import { projectsData } from '../data/projects'

const ProjectDetail = () => {
  const { id } = useParams()
  const project = projectsData.find(p => p.id === parseInt(id))

  if (!project) {
    return (
      <section className="pt-32 pb-20 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-gray-100">Dự án không tồn tại</h1>
          <Link to="/projects" className="text-primary-600 dark:text-primary-400 hover:underline">
            Quay lại danh sách dự án
          </Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="pt-32 pb-20 bg-white dark:bg-dark-900 transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mb-8 transition-colors duration-300"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Quay lại danh sách dự án
          </Link>

          <div className="max-w-5xl mx-auto">
            <div className="mb-8">
              <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full text-sm font-semibold">
                {project.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-gray-100">
              {project.title}
            </h1>

            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl mb-12">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="glass-effect rounded-xl p-6">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Khách Hàng</h3>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{project.client || 'Nội Bộ'}</p>
              </div>
              <div className="glass-effect rounded-xl p-6">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Thời Gian</h3>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{project.duration || '3 tháng'}</p>
              </div>
              <div className="glass-effect rounded-xl p-6">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Trạng Thái</h3>
                <p className="text-lg font-bold text-primary-600 dark:text-primary-400">{project.status || 'Hoàn Thành'}</p>
              </div>
            </div>

            <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
              <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 shadow-xl mb-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Mô Tả Dự Án</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {project.description}
                </p>
                {project.fullDescription && (
                  <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                    {project.fullDescription}
                  </p>
                )}
              </div>

              <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 shadow-xl mb-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Công Nghệ Sử Dụng</h2>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-lg font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.features && (
                <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 shadow-xl mb-8">
                  <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Tính Năng</h2>
                  <ul className="space-y-3">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-gray-600 dark:text-gray-300">
                        <svg className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-lg">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="text-center">
              <Link
                to="/contact"
                className="inline-block px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                Liên Hệ Về Dự Án Tương Tự
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ProjectDetail
