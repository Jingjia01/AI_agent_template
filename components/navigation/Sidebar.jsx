"use client";

import { useState } from "react";
import styles from "./navigation.module.css";
import { motion } from "framer-motion";
import { FiMenu, FiEdit, FiSettings, FiSearch, FiMoreVertical } from "react-icons/fi"; 
import InfiniteScroll from "react-infinite-scroll-component";
import { useSidebarStore } from "@/store/SidebarStore";

const initialChats = [
  "How to learn React",
  "Next.js routing help",
  "CSS flexbox guide",
  "JavaScript async explained",
  "Building a todo app",
  "React hooks tutorial",
  "How to trade crude oil",
  "Euriboor trading signals",
  "Currency market fundamentals",
  "CSS flexbox guide",
  "JavaScript async explained",
  "Building a todo app",
  "React hooks tutorial",
  "How to trade crude oil",
  "Euriboor trading signals",
];

const moreChats = [
  "Stock market basics",
  "Investing in ETFs",
  "Day trading strategies",
  "Understanding options",
  "Forex trading tips",
  "Portfolio diversification",
  "Learning TypeScript",
  "Node.js backend setup",
  "React performance optimization"
];

const SkeletonChat = () => (
  <div className='animate-pulse'>
    <div className="h-8 bg-gray-300 rounded-full w-full mb-3"></div>
    <div className="h-8 bg-gray-300 rounded-full w-full mb-3"></div>
    <div className="h-8 bg-gray-300 rounded-full w-full mb-3"></div>
  </div>
);

const Sidebar = () => {
  const { isSidebarOpen, toggleSidebar } = useSidebarStore();
  const [chats, setChats] = useState(initialChats);
  const [hasMore, setHasMore] = useState(true);

  const fetchMoreChats = () => {
    setTimeout(() => {
      if (moreChats.length === 0) {
        setHasMore(false);
        return;
      }
      setChats((prev) => [...prev, ...moreChats]);
      setHasMore(false);
    }, 1000);
  };

  return (
    <motion.div
      className={styles.sidebar}
      initial={false}
      animate={{ width: isSidebarOpen ? 300 : 80 }}
      transition={{ duration: 0.2, ease: "circOut" }}
      style={{ overflow: "hidden" }}
    >
      <div className={styles.top}>
        <div className={styles.topRow}>
          <button
            className={styles.menu_icon}
            onClick={toggleSidebar}
          >
            <FiMenu size={16} className="text-gray-600 cursor-pointer"/>
          </button>
        </div>

        <div className={styles.top_utils}>
          <button className={styles.new_chat}>
            <FiEdit size={16} className="text-gray-600 stroke-[2.5]" style={{ flexShrink: 0 }}/> 
            <motion.p
              initial={false}
              animate={{ opacity: isSidebarOpen ? 1 : 0 }}
              transition={{ duration: 0.2, ease: "circOut" }}
              className="overflow-hidden whitespace-nowrap text-gray-600 text-base"
            >
              New chat
            </motion.p>
          </button>

          <button className={styles.search}>
            <FiSearch size={16} className="text-gray-600 stroke-[2.5]" style={{ flexShrink: 0 }}/> 
            <motion.p
              initial={false}
              animate={{ opacity: isSidebarOpen ? 1 : 0 }}
              transition={{ duration: 0.2, ease: "circOut" }}
              className="overflow-hidden whitespace-nowrap text-gray-600 text-base"
            >
              Search Chats
            </motion.p>
          </button>
        </div>

        <motion.p
          initial={false}
          animate={{ opacity: isSidebarOpen ? 1 : 0 }}
          transition={{ duration: 0.2, ease: "circOut" }}
          className={styles.chat_title}
        >
          Chats
        </motion.p>

        <div 
           id="chat-scrollable" 
           className={`${styles.chat_lists} ${
             !isSidebarOpen ? styles.hide_scrollbar : ""
           }`}
          >
          <InfiniteScroll
            dataLength={chats.length}
            next={fetchMoreChats}
            hasMore={hasMore}
            loader={
              <div>
                <SkeletonChat />
              </div>
            }
            scrollableTarget="chat-scrollable"
          >
            {chats.map((chat, index) => (
              <div key={index} className={styles.chat_item}>
                <motion.p
                  animate={{ opacity: isSidebarOpen ? 1 : 0 }}
                  className="text-gray-600 truncate flex-1 text-sm"
                >
                  {chat}
                </motion.p>
                {isSidebarOpen && (
                  <button className={styles.more_btn}>
                    <FiMoreVertical size={16} className={styles.more_icon} />
                  </button>
                )}
              </div>
            ))}
          </InfiniteScroll>
      </div>
    </div>

      <div className={styles.bottom}>
        <div className={styles.settings}>
          <FiSettings size={16} className="text-gray-600" style={{ flexShrink: 0 }}/>
          <motion.p
            initial={false}
            animate={{ opacity: isSidebarOpen ? 1 : 0 }}
            transition={{ duration: 0.2, ease: "circOut" }}
            style={{ overflow: "hidden", whiteSpace: "nowrap" }}
            className="text-gray-600"
          >
            Settings & help
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;