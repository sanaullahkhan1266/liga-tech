import React from 'react'

const ProjectCard = (props) => {
    return (
        <>
            <div className='lg:w-1/2 group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full '>
                <img className='h-full w-full object-cover' src={props.image1} alt={props.title1 || "Project"} />
                <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-8'>
                    <h3 className='font-[font2] text-2xl lg:text-4xl uppercase text-white mb-2'>
                        {props.title1 || 'Technology Project'}
                    </h3>
                    <p className='font-[font1] text-base lg:text-lg text-gray-300 leading-relaxed'>
                        {props.desc1 || 'Innovative technology solution'}
                    </p>
                </div>
                <div className='opacity-0 transition-opacity group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/50'>
                    <h2 className='uppercase text-4xl lg:text-6xl font-[font1] border-4 pt-4 px-8 text-white border-white rounded-full'>View Project</h2>
                </div>
            </div>
            <div className='lg:w-1/2 group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full '>
                <img className='h-full w-full object-cover' src={props.image2} alt={props.title2 || "Project"} />
                <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-8'>
                    <h3 className='font-[font2] text-2xl lg:text-4xl uppercase text-white mb-2'>
                        {props.title2 || 'Technology Project'}
                    </h3>
                    <p className='font-[font1] text-base lg:text-lg text-gray-300 leading-relaxed'>
                        {props.desc2 || 'Innovative technology solution'}
                    </p>
                </div>
                <div className='opacity-0 transition-opacity group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/50'>
                    <h2 className='uppercase text-4xl lg:text-6xl font-[font1] border-4 pt-4 px-8 text-white border-white rounded-full'>View Project</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCard