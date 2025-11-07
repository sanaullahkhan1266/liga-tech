import { useGSAP } from '@gsap/react'
import ProjectCard from '../components/projects/ProjectCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'


const Projects = () => {

  const projects = [{
    image1: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1280&h=960&fit=crop&crop=entropy&cs=tinysrgb',
    image2: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1280&h=960&fit=crop&crop=entropy&cs=tinysrgb',
    title1: 'LIGATECHS Platform',
    title2: 'AI Blockchain Solutions',
    desc1: 'Revolutionary blockchain platform combining AI and distributed ledger technology',
    desc2: 'Intelligent automation solutions powered by artificial intelligence'
  }, {
    image1: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1280&h=960&fit=crop&crop=entropy&cs=tinysrgb',
    image2: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1280&h=960&fit=crop&crop=entropy&cs=tinysrgb',
    title1: 'Smart Contracts Hub',
    title2: 'DeFi Applications',
    desc1: 'Automated contract execution with blockchain security',
    desc2: 'Decentralized finance solutions for the future'
  }, {
    image1: 'https://images.unsplash.com/photo-1640161704729-cbe966a08476?w=1280&h=960&fit=crop&crop=entropy&cs=tinysrgb',
    image2: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1280&h=960&fit=crop&crop=entropy&cs=tinysrgb',
    title1: 'NFT Marketplace',
    title2: 'Machine Learning Platform',
    desc1: 'Next-generation NFT trading and creation platform',
    desc2: 'Advanced ML algorithms for blockchain optimization'
  }]


  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.from('.hero', {
      height: '100px',
      stagger: {
        amount: 0.4
      },
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 100%',
        end: 'top -150%',
        scrub: true
      }
    })
  })

  return (
    <div className='lg:p-4 p-2 mb-[100vh]'>
      <div className=' pt-[45vh]'>
        <h2 className='font-[font2] lg:text-[9.5vw] text-7xl uppercase'>Projects</h2>
      </div>
      <div className='-lg:mt-20 lol'>
        {projects.map(function (elem, idx) {
          return <div key={idx} className='hero w-full lg:h-[850px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2'>
            <ProjectCard image1={elem.image1} image2={elem.image2} title1={elem.title1} title2={elem.title2} desc1={elem.desc1} desc2={elem.desc2} />
          </div>
        })}

      </div>
    </div>
  )
}

export default Projects