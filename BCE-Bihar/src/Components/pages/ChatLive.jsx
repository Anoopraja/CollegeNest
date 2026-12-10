import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Headset, LoaderCircle, Send, X } from "lucide-react";
import api from "../api/api.js";

const branches = ["CSE", "ECE", "EE", "ME", "CE"];

const ChatLive = () => {
  const { id } = useParams();
  const [chat, setChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [authRequired, setAuthRequired] = useState(false);
  const [chatEnded, setChatEnded] = useState(false);
  const messagesEndRef = useRef(null);

  const selectedBranch = branches.find(
    (item) => item.toUpperCase() === id?.toUpperCase()
  ) || (id ? null : "General");

  const startChat = async () => {
    setLoading(true);
    setError("");
    setAuthRequired(false);

    try {
      const { data } = await api.post("/live-chat/start", {
        branch: selectedBranch,
      });
      setChat(data.liveChat);
      setMessages(data.liveChat.messages || []);
      setChatEnded(false);
    } catch (requestError) {
      setAuthRequired(requestError.response?.status === 401);
      setError(
        requestError.response?.data?.message || "Could not connect to support. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!selectedBranch) return undefined;

    let active = true;

    api.post("/live-chat/start", { branch: selectedBranch })
      .then(({ data }) => {
        if (!active) return;
        setChat(data.liveChat);
        setMessages(data.liveChat.messages || []);
        setChatEnded(false);
      })
      .catch((requestError) => {
        if (!active) return;
        setAuthRequired(requestError.response?.status === 401);
        setError(
          requestError.response?.data?.message || "Could not connect to support. Please try again."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedBranch]);

  useEffect(() => {
    if (!selectedBranch || !chat?._id) return undefined;

    let active = true;
    const fetchMessages = async () => {
      try {
        const { data } = await api.get(`/live-chat/${chat._id}/messages`);
        if (active) setMessages(data.messages || []);
      } catch (requestError) {
        if (active && requestError.response?.status === 401) {
          setAuthRequired(true);
          setError("Your session has expired. Sign in to continue chatting.");
        }
      }
    };

    fetchMessages();
    const intervalId = window.setInterval(fetchMessages, 3000);
    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [chat?._id, selectedBranch]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !chat?._id || sending) return;

    setSending(true);
    setError("");
    try {
      await api.post(`/live-chat/${chat._id}/messages`, { message: text });
      setDraft("");
      const { data } = await api.get(`/live-chat/${chat._id}/messages`);
      setMessages(data.messages || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Message could not be sent.");
    } finally {
      setSending(false);
    }
  };

  const endChat = async () => {
    if (!chat?._id) return;

    try {
      await api.put(`/live-chat/close/${chat._id}`);
      setChat(null);
      setMessages([]);
      setChatEnded(true);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not close this chat.");
    }
  };

  const formatTime = (value) => new Date(value).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  if (!selectedBranch) {
    return (
      <section className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-full bg-red-50 text-red-500 flex items-center justify-center text-2xl mb-4">
            !
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Branch not found
          </h1>

          <p className="text-slate-500 mt-2">
            The selected branch does not exist.
          </p>
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="min-h-[70vh] bg-slate-50 flex items-center justify-center px-4">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <LoaderCircle className="h-5 w-5 animate-spin text-blue-600" />
          Connecting to support...
        </div>
      </section>
    );
  }

  if (!chat) {
    return (
      <section className="min-h-[70vh] bg-slate-50 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md border border-slate-200 bg-white p-7 text-center shadow-sm">
          <Headset className="mx-auto h-10 w-10 text-blue-600" />
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            {authRequired ? "Sign in to chat" : chatEnded ? "Chat ended" : "Support is unavailable"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {error || "Start a new conversation with the BCE support team."}
          </p>
          {authRequired ? (
            <Link to="/user/login" className="mt-5 inline-flex h-10 items-center bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800">
              Sign in
            </Link>
          ) : (
            <button
              type="button"
              onClick={startChat}
              className="mt-5 h-10 bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Start chat
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[75vh] bg-slate-50 px-4 py-7 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <header className="mb-5 flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-blue-700 text-white">
              <Headset aria-hidden="true" className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold text-slate-900 sm:text-2xl">
                {selectedBranch} Support Chat
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Messages are private between you and the support team.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={endChat}
            title="End chat"
            aria-label="End chat"
            className="flex h-10 w-10 shrink-0 items-center justify-center text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {error && (
          <p role="alert" className="mb-4 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="overflow-hidden border border-slate-200 bg-white shadow-sm">
          <div className="flex h-12 items-center justify-between border-b border-slate-200 px-4 sm:px-6">
            <p className="text-sm font-semibold text-slate-800">Conversation</p>
            <span className="flex items-center gap-2 text-xs text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Connected
            </span>
          </div>

          <div className="h-[min(56vh,520px)] min-h-[300px] overflow-y-auto bg-slate-50 px-4 py-5 sm:px-6">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <Headset className="h-8 w-8 text-blue-700" />
                <h2 className="mt-3 font-semibold text-slate-900">How can we help?</h2>
                <p className="mt-1 max-w-xs text-sm leading-6 text-slate-600">
                  Send a message to start your conversation with BCE support.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((item) => {
                  const isOwnMessage = String(item.senderId) === String(chat.userId);

                  return (
                    <div key={item._id} className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[85%] sm:max-w-[70%] ${isOwnMessage ? "text-right" : ""}`}>
                        <p className="mb-1 px-1 text-xs font-medium text-slate-500">
                          {isOwnMessage ? "You" : item.senderName}
                        </p>
                        <div className={`whitespace-pre-wrap break-words px-4 py-3 text-left text-sm leading-6 ${
                          isOwnMessage
                            ? "bg-blue-700 text-white"
                            : "border border-slate-200 bg-white text-slate-800"
                        }`}>
                          {item.text}
                        </div>
                        <time className="mt-1 block px-1 text-[11px] text-slate-500" dateTime={item.createdAt}>
                          {formatTime(item.createdAt)}
                        </time>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} className="flex gap-2 border-t border-slate-200 p-3 sm:gap-3 sm:p-4">
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={2000}
              placeholder="Write a message..."
              aria-label="Write a message"
              className="h-11 min-w-0 flex-1 border border-slate-300 px-4 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="submit"
              disabled={!draft.trim() || sending}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center bg-blue-700 text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400 sm:w-auto sm:px-5"
            >
              {sending ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              <span className="ml-2 hidden text-sm font-semibold sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ChatLive;