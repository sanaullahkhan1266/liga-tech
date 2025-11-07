import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const Contact = () => {
  gsap.registerPlugin(ScrollTrigger)
  
  useGSAP(() => {
    const tl = gsap.timeline()
    
    // Hero animation
    tl.from('.contact-hero-title', {
      y: 150,
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out'
    })
    .from('.contact-hero-desc', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.6')
    
    // Contact info animation
    gsap.from('.contact-info-item', {
      x: -100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.contact-info',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    })
    
    // Form animation
    gsap.from('.contact-form', {
      x: 100,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.contact-form',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    })
    
    // Services animation
    gsap.from('.service-card', {
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.services-section',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    })
  })

  return (
    <div className='min-h-screen bg-black text-white'>
      {/* Hero Section */}
      <div className='lg:pt-[25vh] pt-[20vh] lg:pb-20 pb-10'>
        <div className='lg:px-8 px-4'>
          <h1 className='contact-hero-title font-[font2] lg:text-[12vw] text-[15vw] uppercase text-center lg:leading-[10vw] leading-[12vw]'>
            Contact
          </h1>
          <div className='contact-hero-desc lg:mt-8 mt-4 text-center'>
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
              <div className='contact-info-item border-b border-white pb-6'>
                <h3 className='font-[font2] lg:text-4xl text-2xl uppercase mb-4'>Get in Touch</h3>
                <p className='font-[font1] lg:text-xl text-base leading-relaxed'>
                  Let's discuss your blockchain vision and transform it into reality with cutting-edge AI technology.
                </p>
              </div>
              
              <div className='space-y-8'>
                <div className='contact-info-item group'>
                  <div className='flex items-center space-x-6 p-6 border border-white rounded-3xl hover:bg-[#D3FD50] hover:text-black transition-all duration-500'>
                    <div className='lg:w-16 w-12 lg:h-16 h-12 bg-[#D3FD50] group-hover:bg-black flex items-center justify-center text-black group-hover:text-[#D3FD50] font-[font2] lg:text-2xl text-lg font-bold rounded-full'>
                      @
                    </div>
                    <div>
                      <h4 className='font-[font2] lg:text-2xl text-xl uppercase'>Email</h4>
                      <p className='font-[font1] lg:text-lg text-base text-gray-300 group-hover:text-black'>contact@ligatechs.com</p>
                    </div>
                  </div>
                </div>
                
                <div className='contact-info-item group'>
                  <div className='flex items-center space-x-6 p-6 border border-white rounded-3xl hover:bg-[#D3FD50] hover:text-black transition-all duration-500'>
                    <div className='lg:w-16 w-12 lg:h-16 h-12 bg-[#D3FD50] group-hover:bg-black flex items-center justify-center text-black group-hover:text-[#D3FD50] font-[font2] lg:text-2xl text-lg font-bold rounded-full'>
                      #
                    </div>
                    <div>
                      <h4 className='font-[font2] lg:text-2xl text-xl uppercase'>Phone</h4>
                      <p className='font-[font1] lg:text-lg text-base text-gray-300 group-hover:text-black'>+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
                
                <div className='contact-info-item group'>
                  <div className='flex items-center space-x-6 p-6 border border-white rounded-3xl hover:bg-[#D3FD50] hover:text-black transition-all duration-500'>
                    <div className='lg:w-16 w-12 lg:h-16 h-12 bg-[#D3FD50] group-hover:bg-black flex items-center justify-center text-black group-hover:text-[#D3FD50] font-[font2] lg:text-2xl text-lg font-bold rounded-full'>
                      ↗
                    </div>
                    <div>
                      <h4 className='font-[font2] lg:text-2xl text-xl uppercase'>Location</h4>
                      <p className='font-[font1] lg:text-lg text-base text-gray-300 group-hover:text-black'>Global - Remote First</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className='contact-form'>
            <div className='border border-white lg:p-12 p-8 rounded-3xl hover:bg-white/5 transition-all duration-500 backdrop-blur-sm'>
              <h3 className='font-[font2] lg:text-4xl text-2xl uppercase mb-8 text-center'>Start a Project</h3>
              <form className='space-y-8'>
                <div>
                  <input 
                    type='text' 
                    className='w-full bg-transparent border-b border-white lg:py-4 py-3 lg:text-xl text-lg font-[font1] focus:outline-none focus:border-[#D3FD50] placeholder-gray-400 rounded-t-3xl px-4'
                    placeholder='YOUR NAME'
                  />
                </div>
                
                <div>
                  <input 
                    type='email' 
                    className='w-full bg-transparent border-b border-white lg:py-4 py-3 lg:text-xl text-lg font-[font1] focus:outline-none focus:border-[#D3FD50] placeholder-gray-400 rounded-t-3xl px-4'
                    placeholder='YOUR EMAIL'
                  />
                </div>
                
                <div>
                  <select className='w-full bg-transparent border-b border-white lg:py-4 py-3 lg:text-xl text-lg font-[font1] focus:outline-none focus:border-[#D3FD50] text-white rounded-t-3xl px-4'>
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
                    className='w-full bg-transparent border-b border-white lg:py-4 py-3 lg:text-xl text-lg font-[font1] focus:outline-none focus:border-[#D3FD50] placeholder-gray-400 resize-none rounded-t-3xl px-4'
                    placeholder='TELL US ABOUT YOUR PROJECT...'
                  ></textarea>
                </div>
                
                <div className='lg:pt-8 pt-4'>
                  <button 
                    type='submit'
                    className='w-full bg-[#D3FD50] text-black lg:py-6 py-4 font-[font2] lg:text-2xl text-xl uppercase font-bold hover:bg-white hover:scale-105 transition-all duration-300 rounded-full'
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
      <div className='services-section lg:px-8 px-4 lg:py-20 py-10 border-t border-white'>
        <div className='text-center lg:mb-20 mb-12'>
          <h2 className='font-[font2] lg:text-[8vw] text-[12vw] uppercase lg:leading-[7vw] leading-[10vw]'>
            Our Services
          </h2>
        </div>
        
        <div className='grid lg:grid-cols-3 gap-8 lg:gap-12'>
          <div className='service-card border border-white lg:p-12 p-8 group hover:bg-[#D3FD50] hover:text-black transition-all duration-500 rounded-3xl hover:scale-105'>
            <div className='text-center'>
              <div className='lg:mb-8 mb-6'>
                <div className='w-20 h-20 mx-auto mb-6 bg-[#D3FD50] group-hover:bg-black rounded-full flex items-center justify-center'>
                  <span className='text-black group-hover:text-[#D3FD50] text-3xl font-bold'>⛓</span>
                </div>
                <h3 className='font-[font2] lg:text-4xl text-2xl uppercase'>Blockchain</h3>
              </div>
              <p className='font-[font1] lg:text-xl text-base leading-relaxed'>
                Secure, scalable blockchain solutions that revolutionize your business operations and create new possibilities.
              </p>
            </div>
          </div>
          
          <div className='service-card border border-white lg:p-12 p-8 group hover:bg-[#D3FD50] hover:text-black transition-all duration-500 rounded-3xl hover:scale-105'>
            <div className='text-center'>
              <div className='lg:mb-8 mb-6'>
                <div className='w-20 h-20 mx-auto mb-6 bg-[#D3FD50] group-hover:bg-black rounded-full flex items-center justify-center'>
                  <span className='text-black group-hover:text-[#D3FD50] text-3xl font-bold'>🤖</span>
                </div>
                <h3 className='font-[font2] lg:text-4xl text-2xl uppercase'>AI Solutions</h3>
              </div>
              <p className='font-[font1] lg:text-xl text-base leading-relaxed'>
                Intelligent systems powered by cutting-edge artificial intelligence that transform how you work and think.
              </p>
            </div>
          </div>
          
          <div className='service-card border border-white lg:p-12 p-8 group hover:bg-[#D3FD50] hover:text-black transition-all duration-500 rounded-3xl hover:scale-105'>
            <div className='text-center'>
              <div className='lg:mb-8 mb-6'>
                <div className='w-20 h-20 mx-auto mb-6 bg-[#D3FD50] group-hover:bg-black rounded-full flex items-center justify-center'>
                  <span className='text-black group-hover:text-[#D3FD50] text-3xl font-bold'>🚀</span>
                </div>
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