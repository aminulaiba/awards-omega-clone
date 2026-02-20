import React from 'react'
import { useState, useEffect, useRef } from 'react'
import { TiLocationArrow } from "react-icons/ti";
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'


import Button from './Button'
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const Hero = () => {

    const [currentIndex, setCurrentIndex] = useState(1);
    let cIndex = useRef(1);
    const [loadedVideo, setLoadedVideo] = useState(0);
    const [hasClicked, setHasClicked] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const totalVideos = 4;
    const nextVideoRef = useRef(null);


    const upcomingVideoIndex = (currentIndex % totalVideos) + 1;
    console.log("currentIndex: ", currentIndex, "upcominvideo: ", upcomingVideoIndex)
    const handleMiniVideoClick = () => {
        setHasClicked(true);
        // cIndex.current = upcomingVideoIndex;
        setCurrentIndex(upcomingVideoIndex);
    }

    const handleVideoLoad = () => {
        setLoadedVideo((prev) => prev+1);
    }




    useGSAP(() => {
        if(!hasClicked) return;

        gsap.set('#next-video', { visibility: 'visible'})

        gsap.to('#next-video', {
            transformOrigin: 'center center',
            scale: 1,
            width: '100%',
            height: '100%',
            ease: 'power1.inOut',
            duration: 1,
            onStart: ()=> {
                nextVideoRef.current.play()
                // cIndex.current = upcomingVideoIndex
                
            },
            onComplete: () => {
                // setCurrentIndex(upcomingVideoIndex);
                setHasClicked(false);
            }
        })


    }, {dependencies: [hasClicked], revertOnUpdate: true,})


    useGSAP(()=>{
        gsap.set('#video-frame', {
            clipPath: 'polygon(14% 0, 72% 0, 88% 90%, 0 95%)',
            borderRadius: "0% 0% 40% 10%",
        });
        gsap.from("#video-frame", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            borderRadius: "0% 0% 0% 0%",
            ease: "power1.inOut",
            scrollTrigger: {
                trigger: "#video-frame",
                start: "center center",
                end: "bottom center",
                scrub: true,
            },
        });
    })


    const getVideoSrc = (index) => `videos/hero-${index}.mp4`;
    return (
    <div className='
    relative h-dvh w-screen overflow-x-hidden
    '>
        <div id='video-frame' className='
        relative z-10 h-dvh w-screen overflow-x-hidden rounded-lg
        bg-cblue-75
        '>
            <div>
                <div onClick={handleMiniVideoClick}
                className='mask-clip-path
                absolute-center absolute z-50 size-64 cursor-pointer
                overflow-hidden rounded-lg
                '>
                    <div className='
                    origin-center scale-50 opacity-0
                    transition-all duration-500 ease-in
                    hover:scale-100 hover:opacity-100
                    '
                    
                    >
                        <video 
                            // ref={nextVideoRef}
                            src={getVideoSrc(upcomingVideoIndex)}
                            loop
                            muted
                            id='current-video'
                            className='size-64 origin-center scale-150
                            object-cover object-center
                            '
                            // onLoadedData={handleVideoLoad}
                        />
                    </div>
                </div>

                <video 
                ref={nextVideoRef}
                src={getVideoSrc(currentIndex)}
                loop
                muted
                id='next-video'
                className='
                absolute-center absolute z-20
                invisible size-64 object-cover object-center
                '
                // onLoadedData={handleVideoLoad}
                />

                <video 
                src={getVideoSrc(currentIndex)}
                autoPlay
                loop
                muted
                className='
                absolute left-0 top-0 size-full object-cover object-center
                '
                // onLoadedData={handleVideoLoad}
                />
                <h1 className='z-40 special-font-b hero-heading
                absolute bottom-5 right-5 text-cblue-75'>
                    Gaming
                </h1>




                <div className='absolute left-0 top-0 z-50 size-full pointer-events-none'>
                    <div className='mt-24 px-5 sm:px-10'>
                        <h1 className='special-font-b hero-heading text-blue-100'>
                            redefi <b>n</b>e
                        </h1>
                        <p className='mb-5 max-w-64 f-robert-regular text-blue-100'>
                            Enter the Metagame Layer Unleash teh play Economy
                        </p>
                        <Button 
                        id="watch-trailer" title="Watch Trailer"
                        leftIcon={<TiLocationArrow />} 
                        containerClass="bg-yellow-300 flex-center gap-1" 
                        />
                    </div>
                </div>
            </div>

            
        </div>
        <h1 className='special-font-b hero-heading
        absolute bottom-5 right-5 text-black'>
            Gaming
        </h1>
    </div>
    )
}

export default Hero