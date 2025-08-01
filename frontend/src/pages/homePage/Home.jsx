import React from 'react';
import {Header} from './components/Header'
import {Hero} from './components/Hero'
import {SearchBar} from './components/SearchBar'
import {StatsBar} from './components/StatsBar'

const poppinsFront = 'font-poppins'

export function Home({role}){
    return(
        <div className="min-h-screen w-full bg-[url('/homePage.jpg')] bg-cover bg-center font-poppins px-8">
            <div className="absolute inset-0 bg-orange-300/20 backdrop-blur-sm z-0"></div>
            <div className="grain-overlay"></div>
            <div className="relative z-10">
                <div className="pt-3">
                    <Header />
                </div>
                <Hero />
                <SearchBar />
                <StatsBar />
            </div>
        </div>
    )
}
