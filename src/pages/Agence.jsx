import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef } from 'react'

const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray = [
    'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1640161704729-cbe966a08476?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1518186233392-c232efbf2373?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb',
  ]

  useGSAP(function () {

    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        // markers: true,
        start: 'top 28%',
        end: 'top -70%',
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1, // smooth scrubbing with 1s easing
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length)
          } else {
            imageIndex = imageArray.length - 1
          }
          imageRef.current.src = imageArray[imageIndex]
        }
      }
    })
  })


  return (
    <div className='parent'>
      <div id='page1' className='py-1 '>
        <div ref={imageDivRef} className='absolute overflow-hidden lg:h-[20vw] h-[30vw] lg:rounded-3xl rounded-xl lg:w-[15vw] w-[25vw] lg:top-96 -top-80 lg:left-[30vw] left-[30vw]'>
          <img ref={imageRef} className='h-full object-cover w-full' src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=480&h=640&fit=crop&crop=entropy&cs=tinysrgb" alt="LIGATECHS Technology" />
        </div>
        <div className='relative font-[font2]'>
          <div className='lg:mt-[55vh] mt-[30vh]'>
            <h1 className='text-[20vw] text-center uppercase leading-[18vw]'>LIGA<br />
              TECHS</h1>
          </div>
          <div className='lg:pl-[40%] lg:mt-20 mt-4 p-3'>
            <p className='lg:text-6xl text-xl leading-tight'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; LIGATECHS is a cutting-edge technology company specializing in artificial intelligence and blockchain solutions. We build the future with innovative AI systems, secure blockchain platforms, smart contracts, and decentralized applications. Our mission is to revolutionize industries through intelligent automation and distributed ledger technology, creating scalable solutions that transform businesses and prepare them for tomorrow's digital landscape.</p>
          </div>
        </div>
      </div>
      <div id='page2' className=" h-screen">

      </div>
    </div>
  )
}

export default Agence