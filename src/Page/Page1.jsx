import React, { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const Page1 = () => {
  const constraintRef = useRef(null)
  const navigate = useNavigate()
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        navigate('/page2')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate])

  const handleHover = () => {
    const randomX = Math.floor(Math.random() * 200) - 100
    const randomY = Math.floor(Math.random() * 200) - 100
    setPosition({ x: randomX, y: randomY })
  }

  return (
    <motion.div
      ref={constraintRef}
      className="w-full min-h-screen flex flex-col gap-16 justify-center items-center bg-black"
    >
      <motion.button
        drag
        dragConstraints={constraintRef}
        dragElastic={0.2}
        initial={{ opacity: 0, y: 40 }} 
        animate={{ opacity: 1, x: position.x, y: position.y }} 
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        whileTap={{ scale: 0.9, backgroundColor: 'green' }}
        className="p-4 text-white border font-bold border-gray-300 rounded-md cursor-pointer"
        onClick={() => navigate('/page2')}
        onHoverStart={handleHover}
      >
        Click Me
      </motion.button>
    </motion.div>
  )
}

export default Page1