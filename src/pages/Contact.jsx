import Contact from '../components/Contact'

const ContactPage = () => {
  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-gray-50 dark:from-dark-900 dark:to-dark-800 transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Liên Hệ Với Chúng Tôi</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Hãy liên hệ với chúng tôi để thảo luận về dự án của bạn
            </p>
          </div>
        </div>
      </section>
      <Contact />
    </>
  )
}

export default ContactPage
