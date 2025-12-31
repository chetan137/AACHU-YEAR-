"use client"

import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

export default function VideoScreen() {
    const videoRef = useRef(null)
    const [showSurprise, setShowSurprise] = useState(false)

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(error => console.log("Video play failed:", error))
        }
    }, [])

    return (
        <motion.div
            initial={{ opacity: 0, }}
            animate={{ opacity: 1, }}
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
        >
            <video
                ref={videoRef}
                className={`w-full h-full object-cover transition-opacity duration-1000 ${showSurprise ? 'opacity-40' : 'opacity-100'}`}
                autoPlay
                muted={false}
                playsInline
                onEnded={() => setShowSurprise(true)}
            >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {showSurprise && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="absolute z-10 w-full max-w-4xl px-4 h-[80vh] flex flex-col justify-center items-center"
                >
                    <div className="bg-black/40 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-pink-500/30 shadow-[0_0_30px_rgba(236,72,153,0.3)] overflow-y-auto max-h-full scrollbar-hide text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]">
                            Happy New Year ❤️ Aachu <span className="text-pink-500">2026</span>
                        </h1>

                        <div className="space-y-6 text-lg md:text-2xl text-pink-100 font-medium leading-relaxed">
                            <p className="text-2xl md:text-3xl font-bold text-pink-400 mb-6 font-serif">
                                Surprise for my SWEET baby Girlfriend ❤️ My Love,
                            </p>

                            <p>
                                I trust you with all my heart, and, I want to walk every step of life only with you.
                                You are the best gift this year has given me, and I want to make every coming year more beautiful with you by my side.
                            </p>

                            <p>
                                Even though I’m not physically near you right now, my dil, dhadkan, aur rooh are always with you.
                                Dil se, dimaag se, aur DKC ke saath I’m already yours.
                                Distance can never change what I feel, because pyaar sirf paas hone se nahi, saath nibhane se hota hai.
                            </p>

                            <p>
                                I didn’t love you just like that… I loved you pure dil se, honestly, deeply.
                                And you know jo saath chhod de, wo <span className="text-pink-400 font-bold">SATH KESAA RIGHT</span>.
                                I choose you, today and always.
                            </p>

                            <p>
                                You are my baby girl, my sweet smile, my sukoon.
                                I want to grow, dream, laugh, and build every year of my life with you.
                            </p>

                            <p className="text-3xl md:text-4xl font-handwriting mt-8 text-pink-500 font-bold drop-shadow-sm">
                                I love you… now, tomorrow, and forever 💖
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </motion.div>
    )
}
