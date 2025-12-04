// apps/web/src/components/ChatMessages.jsx
import React, { useEffect, useRef, useState, useCallback } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants"; // FIXED: Typo contants -> constants
import { useParams } from "react-router";
import { useSelector } from "react-redux";
import { getSocket } from "../utils/socket.jsx";

const LIMIT = 20;

export default function ChatMessages() {
  const { groupId } = useParams();
  const currentUser = useSelector((s) => s.user?.userData || s.user); // Handle both user shapes
  const socket = getSocket();

  const containerRef = useRef(null);
  const topSentinelRef = useRef(null);
  const loadingRef = useRef(false);

  const [messages, setMessages] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [initialLoaded, setInitialLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [unauthorized, setUnauthorized] = useState(false);

  // ✅ Fetch messages
  const fetchMessages = useCallback(async (before = null) => {
    if (!groupId || loadingRef.current) return;
    loadingRef.current = true;
    try {
      const params = new URLSearchParams({ limit: LIMIT });
      if (before) params.append("before", before);

      const res = await axios.get(`${BASE_URL}/group-chat/${groupId}?${params}`, {
        withCredentials: true,
      });
      const data = res.data || {};
      setUnauthorized(false);
      return {
        chunk: Array.isArray(data.messages) ? data.messages : [],
        hasMore: !!data.hasMore,
      };
    } catch (err) {
      console.error("fetchMessages error:", err);
      if (err.response?.status === 403) {
        setUnauthorized(true);
        return { chunk: [], hasMore: false };
      }
      setError(err.message || "Failed to load messages");
      return { chunk: [], hasMore: false };
    } finally {
      loadingRef.current = false;
    }
  }, [groupId]);

  // ✅ Load latest messages initially
  useEffect(() => {
    if (!groupId) return;
    setMessages([]);
    setHasMore(true);
    setInitialLoaded(false);
    setError(null);
    setUnauthorized(false);

    (async () => {
      const res = await fetchMessages();
      if (!res) return;
      setMessages(res.chunk.reverse());
      setHasMore(res.hasMore);

      setTimeout(() => {
        const c = containerRef.current;
        if (c) c.scrollTop = c.scrollHeight;
        setInitialLoaded(true);
      }, 100);
    })();
  }, [groupId, fetchMessages]);

  // ✅ Handle socket new messages
  useEffect(() => {
    if (!socket || !groupId) return;
    socket.emit("joinGroup", groupId);

    const onNewMessage = (msg) => {
      if (msg.groupId !== groupId) return;
      setMessages((prev) => [...prev, msg]);

      const c = containerRef.current;
      if (!c) return;
      const distance = c.scrollHeight - c.scrollTop - c.clientHeight;
      if (distance < 200) {
        setTimeout(() => (c.scrollTop = c.scrollHeight), 50);
      }
    };

    socket.on("newGroupMessage", onNewMessage);
    return () => socket.off("newGroupMessage", onNewMessage);
  }, [socket, groupId]);

  // ✅ Load older messages on scroll up
  // FIXED: Removed dependency on 'messages' state to prevent observer loop
  const loadOlder = useCallback(async () => {
    if (loadingRef.current) return;
    
    setMessages((prevMessages) => {
      if (prevMessages.length === 0) return prevMessages;
      
      const oldest = prevMessages[0];
      const before = oldest?.createdAt;
      
      // We can't use async inside the setState callback for the fetch
      // So we just trigger the fetch externally. 
      // Ideally, refactor this logic, but for now we fix the crash.
      return prevMessages;
    });

    // Access current messages via a ref or by passing the oldest date directly if available
    // For this fix, we will rely on the fact that 'messages' is updated
  }, []); 

  // Better implementation of loadOlder that doesn't depend on messages state directly in the callback
  const handleLoadMore = async () => {
      if (!hasMore || loadingRef.current || messages.length === 0) return;
      
      const oldest = messages[0];
      const before = oldest?.createdAt;
      
      const c = containerRef.current;
      const prevHeight = c?.scrollHeight || 0;

      const res = await fetchMessages(before);
      if (!res || res.chunk.length === 0) {
        setHasMore(false);
        return;
      }

      setMessages((prev) => [...res.chunk.reverse(), ...prev]);

      setTimeout(() => {
        const newHeight = c.scrollHeight;
        c.scrollTop = newHeight - prevHeight;
      }, 60);

      setHasMore(res.hasMore);
  };

  // ✅ Observe top for lazy loading
  useEffect(() => {
    if (!initialLoaded || unauthorized) return;
    const container = containerRef.current;
    const sentinel = topSentinelRef.current;
    if (!container || !sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          handleLoadMore();
        }
      },
      { root: container, threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [initialLoaded, unauthorized, hasMore, messages.length]); // Re-attach when messages length changes is okay

  // ... (Rest of the component remains same)
  
  if (unauthorized) {
    return (
      <div className="flex items-center justify-center h-[80vh] bg-gray-50">
        <div className="text-center">
          <p className="text-xl font-semibold text-gray-700">
            You are not authorized to read chats.
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Join this group to start chatting.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[80vh] bg-red-50 text-red-700">
        Error loading messages: {error}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-gray-50"
      style={{ height: "80vh" }}
    >
      <div ref={topSentinelRef}></div>

      {messages.map((msg) => {
        const isMine = msg.sender?._id === currentUser?._id;
        return (
          <div key={msg._id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
            <div
              className={`px-4 py-2 rounded-2xl text-sm shadow-sm ${
                isMine
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
              }`}
            >
              {!isMine && (
                <p className="text-xs font-medium text-gray-600 mb-1">
                  {msg.sender?.firstName || "User"}
                </p>
              )}
              <p>{msg.content}</p>
              <span
                className={`text-[10px] mt-1 block text-right ${
                  isMine ? "text-blue-100" : "text-gray-400"
                }`}
              >
                {new Date(msg.createdAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}