import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, MessageCircle } from 'lucide-react';
import { useAppStore } from '@/stores/appStore';
import { chatApi } from '@/lib/services';
import { timeAgo, getPhotoUrl } from '@/lib/utils';
import type { Message, Conversation } from '@/types';

function ConversationList() {
  const { conversations, conversationsLoading, fetchConversations } = useAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  if (conversationsLoading) {
    return (
      <div className="space-y-3 px-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex gap-3 items-center">
            <div className="w-14 h-14 rounded-full skeleton" />
            <div className="flex-1">
              <div className="h-4 w-24 skeleton mb-2" />
              <div className="h-3 w-40 skeleton" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 px-4">
        <div className="w-20 h-20 rounded-full bg-primary-600/10 flex items-center justify-center mx-auto mb-6">
          <MessageCircle size={32} className="text-primary-400" />
        </div>
        <h2 className="font-display text-xl font-semibold text-white mb-2">No conversations yet</h2>
        <p className="text-white/40 text-sm max-w-xs mx-auto">
          When you match with someone, start a conversation here.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-1 px-4">
      {conversations.map((conv: Conversation) => {
        const photo = conv.other_profile.photos?.[0];
        return (
          <motion.button
            key={conv.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => navigate(`/app/chat/${conv.id}`)}
            className="w-full flex gap-3 items-center p-3 rounded-2xl hover:bg-white/5 transition-all text-left"
          >
            <div className="w-14 h-14 rounded-full bg-white/5 overflow-hidden flex-shrink-0">
              {photo ? (
                <img src={getPhotoUrl(photo)} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/20 font-display">
                  {conv.other_profile.first_name?.[0]}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-white font-medium text-sm">{conv.other_profile.first_name}</p>
                {conv.last_message && (
                  <span className="text-white/30 text-xs">{timeAgo(conv.last_message.created_at)}</span>
                )}
              </div>
              <p className="text-white/40 text-sm truncate">
                {conv.last_message?.content || 'Start a conversation...'}
              </p>
            </div>
            {conv.unread_count > 0 && (
              <div className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">{conv.unread_count}</span>
              </div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

function ChatRoom({ conversationId }: { conversationId: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    chatApi.getMessages(conversationId).then(({ data }) => setMessages(data));
  }, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    if (!text.trim() || sending) return;
    setSending(true);
    try {
      const { data } = await chatApi.sendMessage(conversationId, text);
      setMessages((prev) => [...prev, data]);
      setText('');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-surface-950">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 glass border-b border-white/5 safe-top">
        <button onClick={() => navigate('/app/chat')} className="text-white/50">
          <ArrowLeft size={22} />
        </button>
        <div>
          <p className="text-white font-medium text-sm">Conversation</p>
          <p className="text-white/30 text-xs">Active now</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.is_mine ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[75%] py-2.5 px-4 rounded-2xl text-sm ${
              msg.is_mine
                ? 'bg-primary-600 text-white rounded-br-md'
                : 'bg-white/5 text-white/80 rounded-bl-md'
            }`}>
              {msg.content}
              <p className={`text-[10px] mt-1 ${msg.is_mine ? 'text-white/40' : 'text-white/20'}`}>
                {timeAgo(msg.created_at)}
                {msg.is_mine && msg.is_read && ' · Read'}
              </p>
            </div>
          </motion.div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 glass border-t border-white/5 safe-bottom">
        <div className="flex gap-2 max-w-lg mx-auto">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            className="input-field flex-1"
            placeholder="Say something thoughtful..."
          />
          <button onClick={send} disabled={sending || !text.trim()}
            className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center text-white disabled:opacity-30 transition-opacity active:scale-95">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Chat() {
  const { conversationId } = useParams();

  if (conversationId) {
    return <ChatRoom conversationId={conversationId} />;
  }

  return (
    <div className="py-6 safe-top max-w-lg mx-auto">
      <div className="px-4 mb-6">
        <div className="flex items-center gap-2 mb-1">
          <MessageCircle size={20} className="text-primary-400" />
          <h1 className="font-display text-2xl font-semibold text-white">Messages</h1>
        </div>
        <p className="text-white/40 text-sm">Your conversations</p>
      </div>
      <ConversationList />
    </div>
  );
}
