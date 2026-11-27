import Marque from '@/components/Marque'
import HeroSection from '../components/HeroSection'
import AboutMe from '@/components/AboutMe'
import FeaturedWork from '@/components/FeaturedWork'
import WhatIBuild from '@/components/WhatIBuild'
import Footer from '@/components/Footer'

export default function Home() {
    return (
        <main className='pt-20 lg:pt-25'>

            <div className='px-4 sm:px-8 lg:pl-85 lg:pt-25 lg:pr-25'>
                <HeroSection />
            </div>
            <Marque />

            <div className='px-3'>
                <AboutMe />
            </div>

            <FeaturedWork />
            <WhatIBuild />
            <Footer />

        </main>
    )
}