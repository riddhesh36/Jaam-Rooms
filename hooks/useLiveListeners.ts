
import { useState, useEffect, useCallback, useRef } from "react";
import { LiveListener } from "@/types";
import { pusherClient } from "@/lib/pusher";

interface ListenerActivity {
  id: string;
  isActive: boolean;
  lastActivity: Date;
  joinedAt: Date;
}

export const useLiveListeners = (roomId: string, initialCount: number = 0) => {
  // Use ref to access latest listeners inside callbacks without re-running effects
  const listenersRef = useRef<LiveListener[]>([]);
  const [listeners, setListeners] = useState<LiveListener[]>([]);
  const [activities, setActivities] = useState<Map<string, ListenerActivity>>(new Map());

  // Sync ref with state
  useEffect(() => {
    listenersRef.current = listeners;
  }, [listeners]);

  // Subscribe to real-time presence
  useEffect(() => {
    const channel = pusherClient.subscribe(roomId);

    const handleJoin = (newListener: LiveListener) => {
      setListeners(prev => {
        // Prevent duplicates
        if (prev.some(l => l.id === newListener.id)) return prev;
        return [newListener, ...prev];
      });

      // Initialize activity for new user
      setActivities(prev => new Map(prev.set(newListener.id, {
        id: newListener.id,
        isActive: true,
        joinedAt: new Date(),
        lastActivity: new Date(),
      })));
    };

    channel.bind('presence:join', handleJoin);

    return () => {
      pusherClient.unsubscribe(roomId);
      channel.unbind('presence:join', handleJoin);
    };
  }, [roomId]);

  // Update listener activity (simple heartbeat simulation or just keep them active)
  // For Real Users, we might want a real heartbeat, but for now let's assume if they are in the list they are active.
  // We remove the random flipping logic.

  // Get active listeners count
  const activeListenersCount = listeners.length;

  return {
    listeners,
    activities,
    totalListeners: listeners.length,
    activeListenersCount,
    setListeners,
  };
};
