'use client'

import { useEffect, useRef } from "react"
import gsap from "gsap"
import SplitType from "split-type"
import TextArea from "./TextArea"

export default function IntroScreen({ text, onTextChange, onSend}) {
  const headingRefs = useRef([])
  const imgRef = useRef(null)

  const addToRefs = (el) => {
    if (el && !headingRefs.current.includes(el)) {
      headingRefs.current.push(el)
    }
  }

  useEffect(() => {
    if (imgRef.current) {
      gsap.set(imgRef.current, { x: 150, opacity: 0 })
      
      gsap.to(imgRef.current, {
        rotation: 360,
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.inOut"
      })
    }

    headingRefs.current.forEach((heading, index) => {
      const split = new SplitType(heading, { types: "lines" })

      split.lines.forEach((line) => {
        const text = line.innerHTML
        line.innerHTML = `<span style="display: block; transform: translateY(70px); opacity: 0">${text}</span>`
      })

      gsap.to(heading.querySelectorAll("span"), {
        translateY: 0,
        duration: 1,
        opacity: 1,
        ease: "power3.out",
        stagger: 0.2,
        delay: 0.5 + index * 0.5
      })
    })
  }, [])

  return (
    <div>
      <div className="flex flex-row gap-3 items-center ml-4">
        <img
          ref={imgRef}
          src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/google-gemini.svg"
          alt="Google Gemini Icon"
          width="22"
          height="22"
        />
        <h2 ref={addToRefs}>Hello Aizen,</h2>
      </div>

      <h1 className="ml-3" ref={addToRefs}>Where should we start?</h1>

      <TextArea
        value={text}
        onChange={(val) => onTextChange(val)} 
        onSubmit={onSend}
      />
    </div>
  )
}