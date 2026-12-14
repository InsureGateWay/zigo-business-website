import React from 'react';
import { Link } from 'react-router-dom';
import { Apple, ArrowLeft, ArrowRight, Images, MessageSquareText, Share2, ShieldCheck, Smartphone, Mail } from 'lucide-react';

const steps = [
  [Images, 'Pick your media', 'Browse your photos and videos. Find what you need by filename, date or album, with optional Smart search.'],
  [MessageSquareText, 'Make the caption yours', 'Write, save and reuse captions, or ask for an optional AI suggestion. Review and edit before sharing.'],
  [Share2, 'Share to your favourite apps', 'Send media and captions to apps such as WhatsApp, Instagram or TikTok. Finish your post in the receiving app.'],
];

export default function Kesaa() {
  return <>
    <section className="bg-[#E6D3BF] px-6 py-16 text-[#3B2A18] md:py-24">
      <div className="mx-auto max-w-7xl">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#7D582E] hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to Zigo Services</Link>
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#7D582E]">Kesaa · Powered by Zigo Business Solutions</p>
            <h1 className="mt-5 text-5xl font-light leading-tight md:text-7xl">Pick. Caption.<br /><span className="font-bold text-[#7D582E]">Share.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed">Your photos, videos and words, ready to share. Kesaa brings your gallery and reusable captions together so you can prepare your next post in one place.</p>
            <a href="#download" className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-[#7D582E] hover:underline">Get Kesaa <ArrowRight className="h-5 w-5" aria-hidden="true" /></a>
          </div>
          <div className="rounded-[2rem] border border-[#7D582E]/15 bg-white/60 p-10 text-center">
            <img src="/kesaa-icon.png" alt="Kesaa app icon" width="144" height="144" className="mx-auto rounded-[2rem] shadow-sm" />
            <p className="mt-6 text-3xl font-bold">Kesaa</p>
            <p className="mt-3 text-[#5F482F]">Easy social media sharing with captions.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold text-[#3B2A18] md:text-4xl">From your gallery to your next post.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">{steps.map(([Icon, title, text], index) => <article key={title} className="rounded-3xl border border-[#E6D3BF] bg-[#FAF7F2] p-7">
          <div className="flex items-center justify-between text-[#7D582E]"><Icon className="h-7 w-7" aria-hidden="true" /><span className="text-sm font-semibold">0{index + 1}</span></div>
          <h3 className="mt-6 text-xl font-semibold text-[#3B2A18]">{title}</h3><p className="mt-3 leading-relaxed text-gray-600">{text}</p>
        </article>)}</div>
      </div>
    </section>
    <section id="download" className="scroll-mt-24 bg-[#FAF7F2] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold text-[#3B2A18] md:text-4xl">Get Kesaa on your phone.</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-gray-600">Choose your platform below. Android is currently available through Google Play internal testing.</p>
        <div className="mt-9 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-[#E6D3BF] bg-white p-8">
            <Smartphone className="h-8 w-8 text-[#7D582E]" aria-hidden="true" /><h3 className="mt-5 text-2xl font-semibold">Android</h3>
            <p className="mt-3 leading-relaxed text-gray-600">Use the Google account invited to testing. Join the test, then follow the Google Play link to install Kesaa.</p>
            <a href="https://play.google.com/apps/internaltest/4701457036371116396" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#7D582E] hover:underline">Download Android test app <ArrowRight className="h-4 w-4" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
            <p className="mt-3 text-sm text-gray-600">Not invited yet? <a href="mailto:info@zigoservices.com?subject=Kesaa%20Android%20testing%20access" className="font-semibold text-[#7D582E] underline underline-offset-4">Request testing access</a>.</p>
          </article>
          <article className="rounded-3xl border border-[#E6D3BF] bg-white p-8">
            <Apple className="h-8 w-8 text-[#7D582E]" aria-hidden="true" /><h3 className="mt-5 text-2xl font-semibold">Apple iPhone</h3>
            <p className="mt-3 font-semibold text-[#7D582E]">Coming soon</p><p className="mt-3 leading-relaxed text-gray-600">An Apple download is not available yet. Contact us to ask about iPhone availability.</p>
            <a href="mailto:info@zigoservices.com?subject=Kesaa%20iPhone%20availability" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#7D582E] hover:underline"><Mail className="h-4 w-4" aria-hidden="true" />Ask about the Apple release</a>
          </article>
        </div>
      </div>
    </section>
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <ShieldCheck className="h-8 w-8 text-[#7D582E]" aria-hidden="true" /><h2 className="mt-5 text-3xl font-semibold text-[#3B2A18]">Your media. Your choices.</h2>
        <div className="mt-5 space-y-4 leading-relaxed text-gray-600"><p>Local captions and gallery search work on your device. You choose which photos and videos Kesaa can access.</p><p>Optional AI caption suggestions need an internet connection and send a selected preview and your caption instructions through Zigo AI to its AI provider.</p><p>Kesaa does not read your chats or post automatically. You complete every post in the destination app; support for media and captions depends on that app. Kesaa is not affiliated with the sharing apps mentioned here.</p></div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#7D582E]"><a className="inline-flex min-h-11 items-center hover:underline" href="https://policy.zigoai.app/privacy-policy#zigo-share">Privacy policy</a><a className="inline-flex min-h-11 items-center hover:underline" href="https://policy.zigoai.app/terms-of-service#zigo-share">Terms of service</a><a className="inline-flex min-h-11 items-center hover:underline" href="mailto:info@zigoservices.com">info@zigoservices.com</a></div>
      </div>
    </section>
  </>;
}
