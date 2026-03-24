"use client";

import { motion } from "framer-motion";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";
import { useSidebarStore } from "@/store/SidebarStore";

const Header = ({ chatTitle = "New Chat" }) => {
  const { isSidebarOpen } = useSidebarStore();

  return (
    <motion.header
      className="fixed top-0 z-50 flex items-center justify-between h-[10vh] bg-white"
      initial={{
        left: isSidebarOpen ? "18.75rem" : "5rem",
        width: isSidebarOpen ? "calc(100% - 18.75rem)" : "calc(100% - 5rem)"
      }}
      animate={{ 
        left: isSidebarOpen ? "18.75rem" : "5rem",
        width: isSidebarOpen ? "calc(100% - 18.75rem)" : "calc(100% - 5rem)"
      }}
      transition={{ duration: 0.2, ease: "circOut" }}
    >
      <div className="flex w-full items-center justify-between px-8 h-14">
        <div className="text-lg font-semibold text-gray-800 shrink-0">
          Dynamiq AI
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
          <h1 className="text-base font-medium text-gray-600 truncate max-w-xs text-center">
            {chatTitle}
          </h1>
        </div>

        <div className="shrink-0">
          <Avatar className="w-9 h-9">
            <AvatarImage src="/profile.webp" alt="User profile" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;