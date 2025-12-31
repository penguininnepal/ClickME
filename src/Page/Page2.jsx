import React from 'react'
import {motion} from 'motion/react'
import TypewriterText from './TypeWriterText'
const Page2 = () => {
  return (
    <motion.div className='w-full min-h-screen flex flex-col gap-16 justify-center items-center bg-black p-22'>
      <TypewriterText text="Congratulations, You have Successfully Pressed Me."
      
      />
    </motion.div>
  )
}

export default Page2
