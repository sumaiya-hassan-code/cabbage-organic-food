import React from 'react'
import Container from '../(Componant)/Container'

const blog = () => {
  return (
    <div>
        <Container>
            <div className="flex flex-col items-center text-center mt-20">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] mb-2">Leatest Blog</h2>
                <p className="text-gray-500 text-xs sm:text-sm">
                A highly efficient slip-ring scanner for today's diagnostic requirements.</p>
            </div>
        </Container>
    </div>
  )
}

export default blog