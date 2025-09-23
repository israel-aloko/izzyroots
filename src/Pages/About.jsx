import React from 'react'
import { ASSETS, BACKGROUNDS } from '../assets'

export default function About() {
  return (
    <div className=''>

      <div className="relative bg-cover bg-center h-[40vh] md:h-[60vh] text-white" style={{ backgroundImage: `url(${BACKGROUNDS.aboutus_background})` }}>
        <div className="absolute inset-0 bg-black/40">
          <div className="text-center mt-40 md:mt-30">
            <h1 className="font-mono text-lg md:text-5xl">ABOUT US</h1>
            <p className="font-mono text-lg md:text-[28px]">Welcome!<br /> At <strong>IZZY ROOTS</strong>, we are passionate about helping you bring <br />a little more life and color in your everyday life. </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row place-items-center justify-between p-8 gap-4">
        <img className="w-[55vw] md:w-[45vw] h-auto" src={BACKGROUNDS.kitchen_background} alt="" />
        <h1 className="text-center text-lg">
          Our story began with a single windowsill garden. <br /> What started as a personal
          love for growing indoor plants soon <br /> grew into something bigger. Friends would visit,
          admire the <br /> greenery, and ask for plant care tips. That's when we realized plants bring <br />
          more than just beauty — they bring calm, fresh air, and a sense of <br /> connection to nature.
          Inspired by this, we created our little plant store, <br /> a place where anyone can find plants
          that fit their lifestyle, whether they're new to plant care or seasoned green thumbs.
        </h1>
      </div>

      <div className="flex flex-col mt-10">
        <h1 className="text-center font-semibold text-3xl md:text-4xl">OUR MISSION & VISION</h1>

        <div className="flex flex-col-reverse md:flex-row justify-center items-center gap-8 p-2 mt-5">
          <div className="flex flex-col place-items-center space-y-6">
            <h1 className="text-xl font-semibold text-center">MISSION</h1>
            <p className="leading-relaxed text-lg text-center">With more people spending long hours indoors and leading busy, stressful lives,<br />
              our mission is to provide affordable, quality plants that aren't always easy to find. <br />
              Plants have been proven to improve mental health, purify the air, and bring a sense of calm. <br />
              Making these benefits accessible to everyone is what keeps us going.
            </p>
          </div>
          <div className="flex justify-center">
            <img className="w-full max-w-md rounded-lg" src={BACKGROUNDS.mission_image} alt="" />
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row-reverse justify-center items-center gap-8 p-2 mt-3.5">
          <div className="flex flex-col place-items-center space-y-6">
            <h1 className="text-xl font-semibold text-center">VISION</h1>
            <p className="leading-relaxed text-lg text-center">We envision a world where homes and workspaces are beautified by nature, <br />even in the smallest ways,
              helping people live more sustainably <br />and in harmony with the environment.
            </p>
          </div>
          <div className="flex justify-center">
            <img className="w-full max-w-md rounded-lg" src={BACKGROUNDS.vision_image} alt="" />
          </div>
        </div>

        <div className="relative bg-cover bg-center h-[35vh] md:h-[70vh] text-white" style={{ backgroundImage: `url(${BACKGROUNDS.hangingflower})` }}>

          <div className="absolute inset-0 bg-black/50">

            <div className="flex flex-col place-items-center mt-[10%] gap-5">
              <h1 className="font-semibold text-2xl md:text-4xl text-center">Let's find the perfect plant for your perfect space</h1>
              <p className="text-lg md:text-xl text-center">From indoor plants to outdoor plant, we've got the greens to suit your plans</p>
              <a href="./shop">
                <button className="cursor-pointer hover:bg-white hover:text-black duration-300 ease-in-out border rounded-3xl py-2 px-5 text-lg md:text-xl">
                  Shop Now
                </button>
              </a>
            </div>

          </div>
        </div>


      </div>
    </div>
  )
}
