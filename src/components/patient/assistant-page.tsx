"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Send, Sparkles } from "lucide-react";
import { PageHeading, Panel } from "@/components/dashboard/widgets";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";

type Message = { text: string; mine: boolean };

const topics = {
  en: [
    { prompt: "What is a routine health check-up?", answer: "A routine check-up is a general visit where you can ask a qualified clinician about your health. What it includes depends on your age, history, and their advice." },
    { prompt: "General tips for drinking water", answer: "Drinking enough fluids is part of everyday wellbeing. Needs differ from person to person. Ask a clinician if an illness or medicine changes how much you should drink." },
    { prompt: "How can I prepare for a doctor visit?", answer: "A written list of questions, current medicines, and relevant records can make a visit easier. Your clinician decides the next step." },
    { prompt: "Where can I find emergency care?", answer: "For urgent symptoms such as severe breathing difficulty, chest pain, heavy bleeding, or fainting, contact local emergency services or the nearest hospital immediately. This assistant cannot assess emergencies." },
  ],
  bn: [
    { prompt: "নিয়মিত স্বাস্থ্য পরীক্ষা কী?", answer: "নিয়মিত স্বাস্থ্য পরীক্ষা এমন একটি সাধারণ ভিজিট, যেখানে আপনি যোগ্য চিকিৎসকের সঙ্গে স্বাস্থ্যের বিষয়ে কথা বলতে পারেন। কী কী থাকবে তা বয়স, ইতিহাস এবং চিকিৎসকের পরামর্শের ওপর নির্ভর করে।" },
    { prompt: "পানি পানের সাধারণ পরামর্শ", answer: "পর্যাপ্ত পানি পান করা দৈনন্দিন সুস্থতার অংশ। প্রয়োজন ব্যক্তিভেদে আলাদা। অসুখ বা ওষুধ পানির পরিমাণ বদলালে চিকিৎসককে জিজ্ঞাসা করুন।" },
    { prompt: "ডাক্তারের কাছে যাওয়ার প্রস্তুতি", answer: "প্রশ্নের তালিকা, চলতি ওষুধ এবং প্রাসঙ্গিক কাগজ সঙ্গে রাখলে ভিজিট সহজ হতে পারে। পরবর্তী পদক্ষেপ চিকিৎসক ঠিক করবেন।" },
    { prompt: "জরুরি সেবা কোথায় পাব?", answer: "প্রচণ্ড শ্বাসকষ্ট, বুকে ব্যথা, অতিরিক্ত রক্তপাত বা অজ্ঞান হয়ে গেলে স্থানীয় জরুরি সেবা বা নিকটস্থ হাসপাতালে যোগাযোগ করুন। এই সহায়ক জরুরি অবস্থা মূল্যায়ন করে না।" },
  ],
};

export function AssistantPage() {
  const [bangla, setBangla] = useState(false);
  const pack = bangla ? topics.bn : topics.en;
  const [messages, setMessages] = useState<Message[]>([{ text: "Hello! I can share general health information from a fixed script.", mine: false }]);
  const [input, setInput] = useState("");

  function reply(text: string) {
    const normalized = text.trim();
    if (!normalized) return;
    const found = pack.find((item) => item.prompt === normalized) ?? pack.find((item) => normalized.toLowerCase().includes(item.prompt.slice(0, 12).toLowerCase()));
    const answer = found?.answer ?? (bangla
      ? "এই সহায়ক শুধু নির্দিষ্ট বিষয়ে আগে থেকে লেখা উত্তর দেয়। রোগ নির্ণয়ের জন্য এটি ব্যবহার করবেন না।"
      : "This assistant only replies with prewritten general information. It cannot diagnose symptoms or suggest treatment.");
    setMessages((current) => [...current, { text: normalized, mine: true }, { text: answer, mine: false }]);
    setInput("");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    reply(input);
  }

  return (
    <>
      <PageHeading title={bangla ? "স্বাস্থ্য সহায়ক" : "Bangla health assistant"} subtitle={bangla ? "পূর্বনির্ধারিত উত্তর · কোনো মডেল সংযুক্ত নয়" : "Prewritten replies only. No language model is connected."} action={<Button type="button" onClick={() => { setBangla((value) => !value); setMessages([{ text: bangla ? "Hello! I can share general health information from a fixed script." : "হ্যালো! আমি নির্দিষ্ট সাধারণ স্বাস্থ্যতথ্য শেয়ার করতে পারি।", mine: false }]); }}>{bangla ? "বাংলা" : "English"}</Button>} />
      <div className="chat-layout">
        <section className="panel chat-panel">
          <div className="chat-heading">
            <span className="assistant-avatar"><Sparkles size={16} /></span>
            <span><b>{bangla ? "স্বাস্থ্যসেতু সহায়ক" : "SwasthyaSetu assistant"}</b><small>{bangla ? "সাধারণ তথ্য" : "General information"}</small></span>
            <StatusBadge>Scripted responses</StatusBadge>
          </div>
          <div className="chat-messages">
            {messages.map((message, index) => <div className={`message${message.mine ? " user" : ""}`} key={`${index}-${message.text.slice(0, 12)}`}>{message.text}<small>{message.mine ? "You" : "Assistant · predefined"}</small></div>)}
          </div>
          <form className="chat-composer" onSubmit={onSubmit}>
            <input aria-label="Message the health assistant" placeholder={bangla ? "একটি বিষয় লিখুন..." : "Ask about a suggested topic..."} value={input} onChange={(event) => setInput(event.target.value)} />
            <button className="chat-send" type="submit" aria-label="Send"><Send size={14} /></button>
          </form>
        </section>
        <div>
          <Panel title={bangla ? "বিষয়" : "Suggested topics"} subtitle={bangla ? "নমুনা প্রশ্ন" : "Sample prompts"}>
            <div className="topic-list">{pack.map((item) => <button key={item.prompt} className="topic-button" type="button" onClick={() => reply(item.prompt)}>{item.prompt} <ArrowRight size={11} /></button>)}</div>
          </Panel>
          <div className="disclaimer"><b>{bangla ? "জরুরি নির্দেশনা" : "Emergency guidance"}</b><br />{bangla ? "এই সহায়ক সাধারণ স্বাস্থ্যতথ্য দেয়, রোগ নির্ণয় নয়। জরুরি উপসর্গে দ্রুত চিকিৎসা নিন।" : "This assistant provides general health information, not medical diagnosis. For urgent symptoms, seek professional medical care."}</div>
        </div>
      </div>
    </>
  );
}
