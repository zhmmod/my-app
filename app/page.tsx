"use client"

import type React from "react"

import { useState } from "react"
import { Heart } from "lucide-react"

export default function AnniversaryGift() {
  const [stage, setStage] = useState<"initial" | "error" | "jk" | "reveal">("initial")
  const [showJkMessage, setShowJkMessage] = useState(false)
  const [showMessagePopup, setShowMessagePopup] = useState(false)
  const [customMessage, setCustomMessage] = useState(
    "Hi, Rabi'atul Adawiyah binti Alam's or Wiyah, salam sayangku, Happy Anniversary to us. I don't know how to say much but I just wanna say thank you so much my Wiyah darling for everything. Thank you for being with me 2 years, ada bila perlu, support, bagi meowmeow semangat dan sebagainya. You did a lot dear, I'm so happy I'm with you 🥹. I do this virtual app just for you...I know it's not much but ni je hadiah yang mwmw boleh bagi and do on my things, I know you like someone yang pandai dalam bidang dia kan? 😊Dalam kata lain mwmw harap kita kahwin nanti dan dapat anak sama-sama. mwwm doa kan Wiyah juga sihat sentiasa dan dimudahkan segala urusan, Ahmad Zuhair sayang Rabi Wiyah sangat-sangat. ❤️❤️❤️",
  )
  const [isMessageSaved, setIsMessageSaved] = useState(false)
  const [isBoxOpening, setIsBoxOpening] = useState(false)

  const handleGiftClick = () => {
    if (stage === "initial") {
      setIsBoxOpening(true)
      setTimeout(() => {
        setStage("error")
        setIsBoxOpening(false)
      }, 1200)
    }
  }

  const handleOpenedGiftClick = () => {
    setShowMessagePopup(true)
  }

  const handleZeroClick = () => {
    if (stage === "error") {
      setShowJkMessage(true)
      setTimeout(() => {
        setStage("jk")
        setTimeout(() => {
          setStage("reveal")
        }, 1000)
      }, 800)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-r from-gradient-start via-gradient-middle to-gradient-end"
        style={{
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        {stage === "initial" && (
          <div className="flex flex-col items-center gap-8 animate-float">
            <button
              onClick={handleGiftClick}
              className="group relative hover:scale-105 active:scale-95 transition-transform duration-300"
              disabled={isBoxOpening}
            >
              {/* 3D Gift Box */}
              <div className="relative w-64 h-64" style={{ perspective: "1000px" }}>
                {/* Box Body */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-36 bg-gradient-to-br from-gift-primary to-gift-secondary rounded-lg shadow-2xl">
                  {/* Front face shine */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-lg" />
                </div>

                {/* Box Lid */}
                <div
                  className={`absolute bottom-36 left-1/2 -translate-x-1/2 w-48 h-12 bg-gradient-to-br from-gift-primary to-gift-secondary rounded-t-lg shadow-xl origin-bottom transition-all duration-1000 ${
                    isBoxOpening ? "animate-lid-open" : ""
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "bottom center",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-t-lg" />

                  {/* Bow on lid */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                    <div className="relative w-24 h-16">
                      {/* Bow Left Loop */}
                      <div className="absolute left-0 w-12 h-12 bg-gradient-to-br from-surprise-yellow to-amber-500 rounded-full shadow-xl transform -rotate-45" />
                      {/* Bow Right Loop */}
                      <div className="absolute right-0 w-12 h-12 bg-gradient-to-br from-surprise-yellow to-amber-500 rounded-full shadow-xl transform rotate-45" />
                      {/* Bow Center */}
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full shadow-lg z-10" />
                      {/* Bow Ribbons */}
                      <div className="absolute -bottom-4 left-2 w-4 h-8 bg-gradient-to-b from-surprise-yellow to-amber-500 transform rotate-12 shadow-md" />
                      <div className="absolute -bottom-4 right-2 w-4 h-8 bg-gradient-to-b from-surprise-yellow to-amber-500 transform -rotate-12 shadow-md" />
                    </div>
                  </div>
                </div>

                {/* Ribbon Vertical */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-48 bg-gradient-to-r from-surprise-yellow via-amber-400 to-surprise-yellow shadow-lg" />

                {/* Ribbon Horizontal */}
                <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-52 h-8 bg-gradient-to-r from-surprise-yellow via-amber-400 to-surprise-yellow shadow-lg" />

                {isBoxOpening && (
                  <>
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute top-32 left-1/2 -translate-x-1/2 w-3 h-3 bg-surprise-yellow rounded-full animate-sparkle-burst shadow-lg"
                        style={{
                          animationDelay: `${i * 0.08}s`,
                          transform: `rotate(${i * 30}deg) translateY(-50px)`,
                        }}
                      />
                    ))}
                  </>
                )}

                {/* Sparkle effects */}
                <div className="absolute top-8 -right-8 w-6 h-6 bg-surprise-yellow rounded-full animate-pulse shadow-lg" />
                <div
                  className="absolute top-16 -left-8 w-4 h-4 bg-love-accent rounded-full animate-pulse shadow-lg"
                  style={{ animationDelay: "0.5s" }}
                />
                <div
                  className="absolute bottom-12 -right-12 w-5 h-5 bg-primary-foreground rounded-full animate-pulse shadow-lg"
                  style={{ animationDelay: "1s" }}
                />
              </div>
            </button>
            <p className="text-primary-foreground text-2xl font-bold text-center drop-shadow-lg">
              Click to open your surprise!
            </p>
          </div>
        )}

        {/* 404 Error Stage */}
        {stage === "error" && (
          <div className="bg-card rounded-3xl shadow-2xl p-12 max-w-2xl w-full">
            <div className="flex flex-col items-center gap-6 text-center">
              <div className="text-9xl font-bold text-error-text flex gap-4">
                <span>4</span>
                <button onClick={handleZeroClick} className="hover:text-love-accent transition-colors cursor-pointer">
                  0
                </button>
                <span>4</span>
              </div>
              <h1 className="text-3xl font-bold text-card-foreground">Oops! Error Detected</h1>
              <p className="text-xl text-error-subtle max-w-md">Looks like you an error, please call the developer</p>
              <div className="mt-4 text-xs text-muted-foreground italic">(Psst... try clicking the 0)</div>
            </div>
          </div>
        )}

        {/* JK Message */}
        {showJkMessage && stage === "jk" && (
          <div className="absolute inset-0 flex items-center justify-center z-20 animate-pop-in">
            <div className="text-primary-foreground text-9xl font-bold drop-shadow-2xl">jk</div>
          </div>
        )}

        {stage === "reveal" && (
          <div className="w-full max-w-[1400px] mx-auto relative px-4">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(40)].map((_, i) => (
                <Heart
                  key={i}
                  className="absolute text-love-accent fill-love-accent opacity-30 animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: `${20 + Math.random() * 30}px`,
                    height: `${20 + Math.random() * 30}px`,
                    animationDelay: `${i * 0.3}s`,
                    animationDuration: `${3 + Math.random() * 4}s`,
                  }}
                />
              ))}
            </div>

            <div className="text-center mb-12 animate-slide-up relative z-10">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-primary-foreground drop-shadow-2xl text-balance">
                Happy Anniversary
              </h1>
            </div>

            <div className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center">
              {/* Center Opened Gift Box */}
              <button
                onClick={handleOpenedGiftClick}
                className="relative w-64 h-64 z-10 animate-pop-in hover:scale-105 transition-transform duration-300 cursor-pointer group"
                style={{ animationDelay: "0.2s" }}
              >
                {/* Box Body */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-36 bg-gradient-to-br from-gift-primary to-gift-secondary rounded-lg shadow-2xl group-hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] transition-shadow">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-lg" />
                  {/* Inner glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent via-surprise-yellow/30 to-surprise-yellow/50 rounded-lg animate-pulse" />
                </div>

                <div
                  className="absolute bottom-36 left-1/2 -translate-x-1/2 w-48 h-12 bg-gradient-to-br from-gift-primary to-gift-secondary rounded-t-lg shadow-xl origin-bottom animate-lid-open"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-t-lg" />

                  {/* Bow on lid */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                    <div className="relative w-20 h-14">
                      <div className="absolute left-0 w-10 h-10 bg-gradient-to-br from-surprise-yellow to-amber-500 rounded-full shadow-xl transform -rotate-45" />
                      <div className="absolute right-0 w-10 h-10 bg-gradient-to-br from-surprise-yellow to-amber-500 rounded-full shadow-xl transform rotate-45" />
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full shadow-lg z-10" />
                    </div>
                  </div>
                </div>

                {/* Ribbon parts */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-36 bg-gradient-to-r from-surprise-yellow via-amber-400 to-surprise-yellow shadow-lg" />

                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-surprise-yellow rounded-full animate-sparkle-burst shadow-lg"
                    style={{
                      animationDelay: `${i * 0.1}s`,
                      transform: `rotate(${i * 45}deg) translateY(-40px)`,
                    }}
                  />
                ))}
              </button>

              <div
                className="absolute top-0 left-0 w-48 md:w-52 group animate-photo-pop-out"
                style={
                  {
                    animationDelay: "0.5s",
                    "--photo-rotation": "-6deg",
                  } as React.CSSProperties
                }
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-gift-primary to-love-accent rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-card rounded-3xl overflow-hidden shadow-xl transform -rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300">
                  <img
                    src="/photo-1.jpg?height=280&width=240&query=romantic couple embracing"
                    alt="Memory 1"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>

              <div
                className="absolute top-0 right-0 w-48 md:w-52 group animate-photo-pop-out"
                style={
                  {
                    animationDelay: "0.6s",
                    "--photo-rotation": "6deg",
                  } as React.CSSProperties
                }
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-gift-primary to-love-accent rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-card rounded-3xl overflow-hidden shadow-xl transform rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300">
                  <img
                    src="/photo-2.jpg?height=280&width=240&query=couple laughing together"
                    alt="Memory 2"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>

              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-52 md:w-56 group animate-photo-pop-out"
                style={
                  {
                    animationDelay: "0.7s",
                    "--photo-rotation": "2deg",
                  } as React.CSSProperties
                }
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-gift-primary to-love-accent rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-card rounded-3xl overflow-hidden shadow-xl transform rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300">
                  <img
                    src="/photo-3.jpg?height=280&width=260&query=couple holding hands sunset"
                    alt="Memory 3"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>

              <div
                className="absolute top-1/2 -translate-y-1/2 left-0 w-48 md:w-52 group animate-photo-pop-out"
                style={
                  {
                    animationDelay: "0.8s",
                    "--photo-rotation": "-8deg",
                  } as React.CSSProperties
                }
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-gift-primary to-love-accent rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-card rounded-3xl overflow-hidden shadow-xl transform -rotate-8 hover:rotate-0 hover:scale-105 transition-all duration-300">
                  <img
                    src="/photo-4.jpg?height=280&width=240&query=romantic couple date night"
                    alt="Memory 4"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>

              <div
                className="absolute top-1/2 -translate-y-1/2 right-0 w-48 md:w-52 group animate-photo-pop-out"
                style={
                  {
                    animationDelay: "0.9s",
                    "--photo-rotation": "8deg",
                  } as React.CSSProperties
                }
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-gift-primary to-love-accent rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-card rounded-3xl overflow-hidden shadow-xl transform rotate-8 hover:rotate-0 hover:scale-105 transition-all duration-300">
                  <img
                    src="/photo-5.jpg?height=280&width=240&query=couple kissing beach"
                    alt="Memory 5"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>

              <div
                className="absolute bottom-0 left-0 w-48 md:w-52 group animate-photo-pop-out"
                style={
                  {
                    animationDelay: "1.0s",
                    "--photo-rotation": "6deg",
                  } as React.CSSProperties
                }
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-gift-primary to-love-accent rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-card rounded-3xl overflow-hidden shadow-xl transform rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300">
                  <img
                    src="/photo-6.jpg?height=280&width=240&query=happy couple portrait"
                    alt="Memory 6"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>

              <div
                className="absolute bottom-0 right-0 w-48 md:w-52 group animate-photo-pop-out"
                style={
                  {
                    animationDelay: "1.1s",
                    "--photo-rotation": "-6deg",
                  } as React.CSSProperties
                }
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-gift-primary to-love-accent rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-card rounded-3xl overflow-hidden shadow-xl transform -rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300">
                  <img
                    src="/photo-7.jpg?height=280&width=240&query=couple dancing romantic"
                    alt="Memory 7"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {showMessagePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-pop-in">
          <div className="bg-card rounded-3xl shadow-2xl p-8 max-w-3xl w-full relative max-h-[90vh] overflow-y-auto">
            <div className="flex flex-col gap-6 text-center pt-4">
              <p className="text-lg text-card-foreground leading-relaxed px-4 text-pretty">{customMessage}</p>

              <button
                onClick={() => setShowMessagePopup(false)}
                className="mt-4 px-8 py-3 bg-gradient-to-r from-gift-primary to-love-accent hover:shadow-lg text-primary-foreground rounded-xl font-semibold transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
