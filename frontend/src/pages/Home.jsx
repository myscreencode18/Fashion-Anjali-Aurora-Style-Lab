import React from 'react'
import HeroSection from '../section/HeroSection'
import LooksSection from '../section/LooksSection'
import StudioSection from '../section/StudioSection'
import LocalStyleSection from '../section/LocalStyleSection'
import ShopLocalSection from '../section/ShopLocalSection'
import CommunitySection from '../section/CommunitySection'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <>
        <HeroSection/>
        <LooksSection/>
        <StudioSection/>
        <LocalStyleSection/>
        <ShopLocalSection/>
        <CommunitySection/>
        <Footer/>
    </>
  )
}

export default Home