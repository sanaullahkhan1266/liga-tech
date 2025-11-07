import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Contact = () => {
  const heroRef = useRef(null)
  const formRef = useRef(null)
  const servicesRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline()
    tl.from('.contact-hero', {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power2.out'
    })
    tl.from('.contact-form', {
      x: 100,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.5')
    tl.from('.contact-info', {
      x: -100,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.8')
    tl.from('.service-card', {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      ease: 'power2.out'
    }, '-=0.3')
  })

  return (
    <div className='bg-black text-white min-h-screen'>
      {/* Hero Section */}
      <div className='contact-hero lg:pt-[25vh] pt-[20vh] lg:pb-20 pb-10'>
        <div className='lg:px-8 px-4'>
          <h1 className='font-[font2] lg:text-[12vw] text-[15vw] uppercase text-center lg:leading-[10vw] leading-[12vw]'>
            Contact
          </h1>
          <div className='lg:mt-8 mt-4 text-center'>
            <p className='font-[font1] lg:text-2xl text-lg lg:w-[60vw] mx-auto leading-relaxed'>
              Ready to build the future with blockchain and AI? Let's create something revolutionary together.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className='lg:px-8 px-4 lg:pb-20 pb-10'>
        <div className='grid lg:grid-cols-2 gap-20 lg:gap-32'>
          {/* Contact Info */}
          <div className='contact-info space-y-12'>
            <div className='space-y-8'>
              <div className='border-b border-white pb-6'>
                <h3 className='font-[font2] lg:text-4xl text-2xl uppercase mb-4'>Get in Touch</h3>
                <p className='font-[font1] lg:text-xl text-base leading-relaxed'>
                  Let's discuss your blockchain vision and transform it into reality with cutting-edge AI technology.
                </p>
              </div>
              
              <div className='space-y-6'>
                <div className='group'>
                  <div className='flex items-center space-x-6'>
                    <div className='lg:w-16 w-12 lg:h-16 h-12 bg-[#D3FD50] flex items-center justify-center text-black font-[font2] lg:text-2xl text-lg font-bold'>
                      @
                    </div>
                    <div>
                      <h4 className='font-[font2] lg:text-2xl text-xl uppercase'>Email</h4>
                      <p className='font-[font1] lg:text-lg text-base text-gray-300'>contact@ligatechs.com</p>
                    </div>
                  </div>
                </div>
                
                <div className='group'>
                  <div className='flex items-center space-x-6'>
                    <div className='lg:w-16 w-12 lg:h-16 h-12 bg-[#D3FD50] flex items-center justify-center text-black font-[font2] lg:text-2xl text-lg font-bold'>
                      #
                    </div>
                    <div>
                      <h4 className='font-[font2] lg:text-2xl text-xl uppercase'>Phone</h4>
                      <p className='font-[font1] lg:text-lg text-base text-gray-300'>+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
                
                <div className='group'>
                  <div className='flex items-center space-x-6'>
                    <div className='lg:w-16 w-12 lg:h-16 h-12 bg-[#D3FD50] flex items-center justify-center text-black font-[font2] lg:text-2xl text-lg font-bold'>
                      ↗
                    </div>
                    <div>
                      <h4 className='font-[font2] lg:text-2xl text-xl uppercase'>Location</h4>
                      <p className='font-[font1] lg:text-lg text-base text-gray-300'>Global - Remote First</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className='contact-form'>
            <div className='border border-white lg:p-12 p-8'>
              <h3 className='font-[font2] lg:text-4xl text-2xl uppercase mb-8 text-center'>Start a Project</h3>
              <form className='space-y-8'>
                <div>
                  <input 
                    type='text' 
                    className='w-full bg-transparent border-b border-white lg:py-4 py-3 lg:text-xl text-lg font-[font1] focus:outline-none focus:border-[#D3FD50] placeholder-gray-400'
                    placeholder='YOUR NAME'
                  />
                </div>
                
                <div>
                  <input 
                    type='email' 
                    className='w-full bg-transparent border-b border-white lg:py-4 py-3 lg:text-xl text-lg font-[font1] focus:outline-none focus:border-[#D3FD50] placeholder-gray-400'
                    placeholder='YOUR EMAIL'
                  />
                </div>
                
                <div>
                  <select className='w-full bg-transparent border-b border-white lg:py-4 py-3 lg:text-xl text-lg font-[font1] focus:outline-none focus:border-[#D3FD50] text-white'>
                    <option className='bg-black text-white'>BLOCKCHAIN DEVELOPMENT</option>
                    <option className='bg-black text-white'>AI SOLUTIONS</option>
                    <option className='bg-black text-white'>SMART CONTRACTS</option>
                    <option className='bg-black text-white'>DEFI APPLICATIONS</option>
                    <option className='bg-black text-white'>NFT PLATFORMS</option>
                    <option className='bg-black text-white'>OTHER</option>
                  </select>
                </div>
                
                <div>
                  <textarea 
                    rows='4'
                    className='w-full bg-transparent border-b border-white lg:py-4 py-3 lg:text-xl text-lg font-[font1] focus:outline-none focus:border-[#D3FD50] placeholder-gray-400 resize-none'
                    placeholder='TELL US ABOUT YOUR PROJECT...'
                  ></textarea>
                </div>
                
                <div className='lg:pt-8 pt-4'>
                  <button 
                    type='submit'
                    className='w-full bg-[#D3FD50] text-black lg:py-6 py-4 font-[font2] lg:text-2xl text-xl uppercase font-bold hover:bg-white transition-colors duration-300'
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className='lg:px-8 px-4 lg:py-20 py-10 border-t border-white'>
        <div className='text-center lg:mb-20 mb-12'>
          <h2 className='font-[font2] lg:text-[8vw] text-[12vw] uppercase lg:leading-[7vw] leading-[10vw]'>
            Our Services
          </h2>
        </div>
        
        <div className='grid lg:grid-cols-3 gap-8 lg:gap-12'>
          <div className='service-card border border-white lg:p-12 p-8 group hover:bg-[#D3FD50] hover:text-black transition-all duration-500'>
            <div className='text-center'>
              <div className='lg:mb-8 mb-6'>
                <h3 className='font-[font2] lg:text-4xl text-2xl uppercase'>Blockchain</h3>
              </div>
              <p className='font-[font1] lg:text-xl text-base leading-relaxed'>
                Secure, scalable blockchain solutions that revolutionize your business operations and create new possibilities.
              </p>
            </div>
          </div>
          
          <div className='service-card border border-white lg:p-12 p-8 group hover:bg-[#D3FD50] hover:text-black transition-all duration-500'>
            <div className='text-center'>
              <div className='lg:mb-8 mb-6'>
                <h3 className='font-[font2] lg:text-4xl text-2xl uppercase'>AI Solutions</h3>
              </div>
              <p className='font-[font1] lg:text-xl text-base leading-relaxed'>
                Intelligent systems powered by cutting-edge artificial intelligence that transform how you work and think.
              </p>
            </div>
          </div>
          
          <div className='service-card border border-white lg:p-12 p-8 group hover:bg-[#D3FD50] hover:text-black transition-all duration-500'>
            <div className='text-center'>
              <div className='lg:mb-8 mb-6'>
                <h3 className='font-[font2] lg:text-4xl text-2xl uppercase'>Future Tech</h3>
              </div>
              <p className='font-[font1] lg:text-xl text-base leading-relaxed'>
                Preparing your business for tomorrow's technological landscape with innovative solutions and strategic foresight.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact