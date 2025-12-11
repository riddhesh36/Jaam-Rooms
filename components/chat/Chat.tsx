"use client";

import { useEffect, useState, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { pusherClient } from "@/lib/pusher";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Send, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
    id: string;
    content: string;
    userId: string;
    user: {
        name: string | null;
        avatar: string | null;
    };
    createdAt: string | Date;
}

interface ChatProps {
    roomId: string;
}

export const Chat = ({ roomId }: ChatProps) => {
    const { user } = useAuth();
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Subscribe to Pusher channel
        pusherClient.subscribe(roomId);

        // Bind event
        const messageHandler = (message: Message) => {
            setMessages((current) => [...current, message]);
        };

        pusherClient.bind('chat:message', messageHandler);

        return () => {
            pusherClient.unsubscribe(roomId);
            pusherClient.unbind('chat:message', messageHandler);
        };
    }, [roomId]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !user) return;

        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    roomId,
                    content: newMessage,
                }),
            });

            if (response.ok) {
                setNewMessage("");
            }
        } catch (error) {
            console.error("Failed to send message", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[600px] bg-black rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="p-5 border-b border-gray-800 flex items-center gap-3 bg-[#0A0A0A]">
                <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-[#CCFF00]" />
                </div>
                <div>
                    <h3 className="font-bold text-white text-lg tracking-tight">Live Vibe</h3>
                    <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">Real-time Chat</p>
                </div>
            </div>

            {/* Messages List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-gray-500 text-center p-4">
                        <MessageSquare className="w-12 h-12 mb-2 opacity-20" />
                        <p>No messages yet. Start the conversation!</p>
                    </div>
                ) : (
                    messages.map((message) => {
                        const isOwn = message.userId === user?.id;
                        return (
                            <div
                                key={message.id}
                                className={`flex items-start gap-3 ${isOwn ? "flex-row-reverse" : ""
                                    }`}
                            >
                                <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0 border border-gray-700 overflow-hidden">
                                    {message.user.avatar ? (
                                        <img src={message.user.avatar} alt={message.user.name || "User"} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-xs font-bold text-gray-400">
                                            {message.user.name?.[0] || "?"}
                                        </span>
                                    )}
                                </div>
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm ${isOwn
                                        ? "bg-[#CCFF00] text-black rounded-tr-sm font-medium"
                                        : "bg-[#bf793b] text-gray-200 border border-gray-800 rounded-tl-sm"
                                        }`}
                                >
                                    <p className={`font-bold text-xs mb-1 uppercase tracking-wider ${isOwn ? "text-black/60" : "text-gray-200"
                                        }`}>
                                        {/* @ts-ignore - nickname might not be in type yet but IS in API response */}
                                        {message.user.nickname || message.user.name || "Anonymous"}
                                    </p>
                                    <p className="leading-relaxed text-gray-200">{message.content}</p>
                                </div>
                            </div>
                        );
                    })
                )}
                <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={sendMessage} className="p-4 bg-black border-t border-gray-800">
                <div className="flex gap-3">
                    <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 bg-[#1A1A1A] border-gray-800 text-white placeholder:text-gray-600 focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00]/50 rounded-full px-6"
                        disabled={isLoading}
                    />
                    <Button
                        type="submit"
                        size="icon"
                        className="bg-[#CCFF00] text-black hover:bg-[#B3E600] rounded-full w-12 h-12 flex items-center justify-center transition-transform hover:scale-105"
                        disabled={isLoading || !newMessage.trim()}
                    >
                        <Send className="w-5 h-5 ml-0.5" />
                    </Button>
                </div>
            </form>
        </div>
    );
};
