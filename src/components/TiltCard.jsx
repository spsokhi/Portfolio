import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * Subtle 3D tilt-on-hover wrapper. Tracks the pointer over the card
 * and rotates it slightly toward the cursor for a premium, tactile feel.
 * Disabled automatically on coarse (touch) pointers.
 */
export default function TiltCard({ children, className = '', max = 7, as = 'div', ...rest }) {
  const ref = useRef(null)
  const MotionTag = motion[as] || motion.div
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), {
    stiffness: 200,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), {
    stiffness: 200,
    damping: 20,
  })

  const handleMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d' }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
