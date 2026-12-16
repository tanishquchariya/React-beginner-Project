import React from 'react'

const Healthcare = () => {
  return (
    <>
    <section className='healthcare' id='about' >
    <div className='healthcare-left'>
        <img src="photo2.svg" alt="Healthcare providers illustration" />
    </div>
    <div className='healthcare-right'>
        <h1>Leading healthcare providers</h1>
                <div className="healthcare-line"></div>

        <p>doctocJI provides progressive, and affordable
          healthcare, accessible on mobile and online for
          everyone. To us, it's not just work. We take
          pride in the solutions we deliver.</p>
        <button  type='button' className='health-btn'>Learn more</button>
    </div>
    </section>
    </>
  )
}

export default Healthcare