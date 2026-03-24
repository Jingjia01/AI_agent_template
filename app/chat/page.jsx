'use client'

import { useState } from "react"
import styles from "./chat.module.css"
import TextArea from "./components/TextArea"
import IntroScreen from "./components/IntroScreen"
import { streamGPT } from "@/app/api/chat"
import InfiniteScroll from "react-infinite-scroll-component"
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Home() {
  const [text, setText] = useState("")
  const [chatHistory, setChatHistory] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    // Check both text and isLoading to prevent multiple sends
    if (!text.trim() || isLoading) return

    const userMessage = { role: "user", content: text }
    const newHistory = [...chatHistory, userMessage]
    const assistantMessage = { role: "assistant", content: "", isStreaming: true }
    newHistory.push(assistantMessage)

    // Update state
    setChatHistory(newHistory)
    setText("")
    setIsLoading(true)

    let assistantContent = ""

    try {
      await streamGPT(text, (chunk) => {
        assistantContent += chunk
        setChatHistory((prev) => {
          const updated = [...prev]
          updated[updated.length - 1].content = assistantContent
          return updated
        })
      })

      // Mark streaming as complete
      setChatHistory((prev) => {
        const updated = [...prev]
        updated[updated.length - 1].isStreaming = false
        return updated
      })
    } catch (error) {
      console.error("Error streaming GPT:", error)
      setChatHistory((prev) => {
        const updated = [...prev]
        updated[updated.length - 1].content = "Sorry, there was an error processing your request."
        updated[updated.length - 1].isStreaming = false
        return updated
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleTextChange = (newText) => {
    setText(newText)
  }

  if (chatHistory.length === 0) {
    return (
      <div className={styles.chat_page}>
        <div className={styles.intro_wrapper}>
          <IntroScreen 
            text={text} 
            onTextChange={handleTextChange} 
            onSend={handleSendMessage}
          />
        </div>
      </div>
    )
  }

  return (
    <div className={styles.chat_page}>
      <div id="chat-container" className={styles.chat_container}>
        <InfiniteScroll
          dataLength={chatHistory.length}
          next={() => {}}
          hasMore={false}
          scrollableTarget="chat-container"
          inverse={true}
          className={styles.chat_history}
        >
          {chatHistory.map((message, index) => (
            <div
              key={index}
              className={`${styles.message} ${styles[`message_${message.role}`]}`}
            >
              <div className={styles.message_content}>
                {message.role === "assistant" ? (
                  <div className={styles.chatData}>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {message.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  message.content
                )}
                {message.isStreaming && <span className={styles.typing_cursor} />}
                </div>
            </div>
          ))}
        </InfiniteScroll>
      </div>

      <div className={styles.input_area}>
        <TextArea
          value={text}
          onChange={handleTextChange}
          onSubmit={handleSendMessage}
          disabled={isLoading}
          placeholder="Type your message..."
          width="850px"
        />
      </div>
    </div>
  )
}