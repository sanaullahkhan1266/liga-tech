import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const Blog = () => {
  gsap.registerPlugin(ScrollTrigger)

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Blockchain Technology',
      excerpt: 'Exploring how blockchain is revolutionizing industries and creating new possibilities for decentralized systems.',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb',
      category: 'Blockchain',
      date: 'November 2024',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'AI Integration in Modern Business',
      excerpt: 'How artificial intelligence is transforming business operations and creating intelligent automation solutions.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb',
      category: 'AI',
      date: 'October 2024',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Smart Contracts Revolution',
      excerpt: 'Understanding how smart contracts are automating agreements and eliminating intermediaries in various sectors.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb',
      category: 'Smart Contracts',
      date: 'September 2024',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'DeFi: Decentralized Finance Future',
      excerpt: 'The rise of decentralized finance and its impact on traditional banking and financial systems.',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb',
      category: 'DeFi',
      date: 'August 2024',
      readTime: '8 min read'
    },
    {
      id: 5,
      title: 'NFT Technology Beyond Art',
      excerpt: 'Exploring practical applications of NFT technology in gaming, real estate, and digital identity verification.',
      image: 'https://images.unsplash.com/photo-1640161704729-cbe966a08476?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb',
      category: 'NFT',
      date: 'July 2024',
      readTime: '4 min read'
    },
    {
      id: 6,
      title: 'Machine Learning in Blockchain',
      excerpt: 'How machine learning algorithms are enhancing blockchain security and optimizing transaction processing.',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb',
      category: 'ML & Blockchain',
      date: 'June 2024',
      readTime: '9 min read'
    }
  ]

  useGSAP(() => {
    const tl = gsap.timeline()
    
    // Hero animation
    tl.from('.blog-hero-title', {
      y: 150,
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out'
    })
    .from('.blog-hero-desc', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.6')
    
    // Featured post animation
    gsap.from('.featured-post', {
      scale: 0.9,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.featured-post',
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      }
    })
    
    // Blog cards staggered animation
    gsap.from('.blog-card', {
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.blog-grid',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
    
    // Newsletter animation
    gsap.from('.newsletter-section', {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.newsletter-section',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    })
  })

  return (
    <div className='bg-black text-white min-h-screen'>
      {/* Hero Section */}
      <div className='blog-hero lg:pt-[25vh] pt-[20vh] lg:pb-20 pb-10'>
        <div className='lg:px-8 px-4'>
          <h1 className='blog-hero-title font-[font2] lg:text-[12vw] text-[15vw] uppercase text-center lg:leading-[10vw] leading-[12vw]'>
            Blog
          </h1>
          <div className='blog-hero-desc lg:mt-8 mt-4 text-center'>
            <p className='font-[font1] lg:text-2xl text-lg lg:w-[60vw] mx-auto leading-relaxed'>
              Insights, trends, and innovations in blockchain, AI, and future technologies from the LIGATECHS team.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Post */}
      <div className='lg:px-8 px-4 lg:mb-20 mb-10'>
        <div className='featured-post border border-white lg:p-12 p-8 rounded-3xl hover:bg-white hover:text-black transition-all duration-500 group'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div>
              <div className='mb-4'>
                <span className='bg-[#D3FD50] text-black px-6 py-3 font-[font2] text-sm uppercase font-bold rounded-full'>
                  Featured
                </span>
              </div>
              <h2 className='font-[font2] lg:text-5xl text-3xl uppercase lg:leading-[1.1] leading-tight mb-6'>
                {blogPosts[0].title}
              </h2>
              <p className='font-[font1] lg:text-xl text-base leading-relaxed mb-6'>
                {blogPosts[0].excerpt}
              </p>
              <div className='flex items-center space-x-6 text-gray-400 group-hover:text-gray-600'>
                <span className='font-[font1] text-sm'>{blogPosts[0].category}</span>
                <span className='font-[font1] text-sm'>{blogPosts[0].date}</span>
                <span className='font-[font1] text-sm'>{blogPosts[0].readTime}</span>
              </div>
              <button className='mt-8 border border-white group-hover:border-black hover:bg-[#D3FD50] hover:text-black px-8 py-4 font-[font2] text-lg uppercase transition-all duration-300 rounded-full'>
                Read More
              </button>
            </div>
            <div className='overflow-hidden rounded-3xl'>
              <img 
                src={blogPosts[0].image} 
                alt={blogPosts[0].title}
                className='w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500'
              />
            </div>
          </div>
        </div>
      </div>

      {/* Blog Grid */}
      <div className='blog-grid lg:px-8 px-4 lg:pb-20 pb-10'>
        <div className='grid lg:grid-cols-3 md:grid-cols-2 gap-8'>
          {blogPosts.slice(1).map((post, index) => (
            <div key={post.id} className='blog-card border border-white group hover:bg-[#D3FD50] hover:text-black transition-all duration-500 rounded-3xl overflow-hidden hover:scale-[1.02] hover:shadow-2xl'>
              <div className='overflow-hidden'>
                <img 
                  src={post.image} 
                  alt={post.title}
                  className='w-full h-[250px] object-cover group-hover:scale-105 transition-transform duration-500'
                />
              </div>
              <div className='lg:p-8 p-6'>
                <div className='mb-4'>
                  <span className='text-sm font-[font1] text-gray-400 group-hover:text-black bg-gray-900 group-hover:bg-black group-hover:text-white px-3 py-1 rounded-full'>
                    {post.category}
                  </span>
                </div>
                <h3 className='font-[font2] lg:text-2xl text-xl uppercase mb-4 lg:leading-tight leading-snug'>
                  {post.title}
                </h3>
                <p className='font-[font1] text-base leading-relaxed mb-6'>
                  {post.excerpt}
                </p>
                <div className='flex items-center justify-between text-sm'>
                  <span className='font-[font1] text-gray-400 group-hover:text-black'>
                    {post.date}
                  </span>
                  <span className='font-[font1] text-gray-400 group-hover:text-black'>
                    {post.readTime}
                  </span>
                </div>
                <button className='mt-6 font-[font2] text-sm uppercase border-b border-current hover:border-transparent transition-all duration-300 bg-black group-hover:bg-white text-white group-hover:text-black px-4 py-2 rounded-full'>
                  Read Article →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className='newsletter-section border-t border-white lg:px-8 px-4 lg:py-20 py-10'>
        <div className='text-center lg:mb-12 mb-8'>
          <h2 className='font-[font2] lg:text-6xl text-4xl uppercase mb-6'>
            Stay Updated
          </h2>
          <p className='font-[font1] lg:text-xl text-base lg:w-[50vw] mx-auto leading-relaxed'>
            Subscribe to our newsletter for the latest insights on blockchain, AI, and emerging technologies.
          </p>
        </div>
        
        <div className='lg:w-[60vw] mx-auto'>
          <div className='flex lg:flex-row flex-col gap-4 bg-white/5 p-8 rounded-3xl backdrop-blur-sm border border-white/20'>
            <input 
              type='email' 
              placeholder='YOUR EMAIL ADDRESS'
              className='flex-1 bg-transparent border border-white lg:px-8 px-6 lg:py-6 py-4 font-[font1] lg:text-lg text-base placeholder-gray-400 focus:outline-none focus:border-[#D3FD50] rounded-full'
            />
            <button className='bg-[#D3FD50] text-black lg:px-12 px-8 lg:py-6 py-4 font-[font2] lg:text-lg text-base uppercase font-bold hover:bg-white hover:scale-105 transition-all duration-300 rounded-full'>
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog