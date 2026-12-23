'use client';

import { useState, useEffect } from 'react';
import { Shield, Users, Heart, MapPin, Phone, Mail } from 'lucide-react';

const faiths = [
  { id: 'christianity', name: 'Christianity', history: 'Rooted in the life and teachings of Jesus of Nazareth in the 1st century CE. Grew into one of the world’s largest faith traditions.', principles: 'Emphasis on love of neighbour and communal worship. Large gatherings require careful crowd and child-safety planning.' },
  { id: 'islam', name: 'Islam', history: 'Emerged in 7th-century Arabia. Centres on the Quran and the Five Pillars, with Friday prayer and major pilgrimage.', principles: 'Strong tradition of community care. Mosques and pilgrimage sites manage large, recurring crowds.' },
  { id: 'hinduism', name: 'Hinduism', history: 'One of the world’s oldest living traditions, developing over millennia on the Indian subcontinent.', principles: 'Temple festivals and processions require crowd and child-safety measures.' },
  { id: 'buddhism', name: 'Buddhism', history: 'Founded by Siddhartha Gautama in northern India. Emphasises mindfulness and compassion.', principles: 'Retreats and festivals benefit from structured safety planning.' },
  { id: 'judaism', name: 'Judaism', history: 'Ancient monotheistic tradition with roots in the Hebrew Bible.', principles: 'Synagogues manage regular and high-holy-day attendance with long-standing child-safety priorities.' },
  { id: 'sikhism', name: 'Sikhism', history: 'Founded in the 15th century in the Punjab by Guru Nanak. Centres on equality and service.', principles: 'Large gurdwara events require orderly crowd and food-safety management.' },
  { id: 'bahai', name: 'Baháʼí', history: 'Founded in the 19th century. Emphasises the unity of humanity and of religion.', principles: 'Devotional gatherings benefit from calm, well-organised spaces.' },
  { id: 'jainism', name: 'Jainism', history: 'Ancient Indian tradition emphasising non-violence toward all living beings.', principles: 'Temple gatherings and festivals require respectful crowd care.' },
];

export default function Home() {
  const [selected, setSelected] = useState(null);
  const [locationNote, setLocationNote] = useState('Detecting your region...');
  const [crowdInput, setCrowdInput] = useState('');
  const [crowdResult, setCrowdResult] = useState(null);
  const [analysing, setAnalysing] = useState(false);

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude } = pos.coords;
          if (latitude > -5 && latitude < 5) setLocationNote('East Africa region detected. Showing guidance relevant to large weekend and festival gatherings common in Kenya and neighbouring countries.');
          else if (latitude > 20 && latitude < 40) setLocationNote('Region detected. Guidance adapted for urban congregational patterns common in many Middle Eastern and South Asian cities.');
          else setLocationNote('Global mode. General crowd and child-safety guidance active for your area.');
        },
        () => setLocationNote('Location not shared. Using global safety guidance.')
      );
    } else {
      setLocationNote('Global safety guidance active.');
    }
  }, []);

  const analyseCrowd = () => {
    if (!crowdInput.trim()) return;
    setAnalysing(true);
    setTimeout(() => {
      setCrowdResult({
        density: 'Moderate to High',
        risk: 'Elevated at exits during dismissal',
        recommendation: 'Position stewards at main exits. Open secondary doors 10 minutes early. Maintain clear child-collection point.',
        confidence: 89,
      });
      setAnalysing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass border-b border-faith-gold/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="FAITHGUARD" className="w-10 h-10" />
            <span className="text-2xl font-display font-bold tracking-tight">FAITHGUARD</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="/faiths" className="hover:text-faith-gold transition">Faiths</a>
            <a href="/services" className="hover:text-faith-gold transition">Services</a>
            <a href="/technology" className="hover:text-faith-gold transition">Technology</a>
            <a href="/compliance" className="hover:text-faith-gold transition">Trust</a>
            <a href="#contact" className="hover:text-faith-gold transition">Partner</a>
          </div>
          <a href="#contact" className="bg-faith-gold text-black px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-faith-soft transition glow-gold">Start a Conversation</a>
        </div>
      </nav>

      <section className="pt-32 pb-12 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-faith-gold/5 via-transparent to-transparent" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-faith-gold/10 border border-faith-gold/30 text-faith-gold px-4 py-2 rounded-full text-sm mb-8">
            <Shield className="w-4 h-4" /> All Faiths. One Standard of Care.
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">Protecting the gathering.<br /><span className="gradient-gold">Honouring every tradition.</span></h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">Specialised safety for churches, mosques, temples, gurdwaras, synagogues, and pilgrimage sites. Crowd management, child safeguarding, and discreet security that respects the sacred.</p>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="max-w-4xl mx-auto glass rounded-2xl p-4 text-center text-sm text-gray-300">
          <span className="text-faith-gold font-semibold">Region Guidance: </span>{locationNote}
        </div>
      </section>

      <section id="faiths" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-center mb-4">Choose a Tradition</h2>
          <p className="text-center text-gray-400 mb-10">Select a faith to view history, then open its multi-episode story.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {faiths.map((f) => (
              <div key={f.id} className="space-y-2">
                <button onClick={() => setSelected(f)} className={`w-full glass rounded-2xl p-4 text-center transition hover:border-faith-gold/50 ${selected?.id === f.id ? 'border-faith-gold/60' : ''}`}>
                  <span className="font-semibold">{f.name}</span>
                </button>
                <a href={`/faiths/${f.id}`} className="block text-xs text-center text-faith-gold hover:underline">View Episodes →</a>
              </div>
            ))}
          </div>
          {selected && (
            <div className="glass rounded-3xl p-8 max-w-3xl mx-auto">
              <h3 className="text-3xl font-display font-bold text-faith-gold mb-4">{selected.name}</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">{selected.history}</p>
              <p className="text-gray-400 leading-relaxed mb-4"><strong className="text-white">Safety relevance:</strong> {selected.principles}</p>
              <a href={`/faiths/${selected.id}`} className="inline-block bg-faith-gold text-black px-6 py-2 rounded-full font-semibold text-sm">Open Full Story Episodes</a>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 px-6 bg-faith-navy/40">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[{icon:Users,title:'Crowd Safety',desc:'Steward training, exit planning, and density awareness for services and festivals.'},{icon:Heart,title:'Child Safeguarding',desc:'Check-in systems and trained personnel so children remain accounted for.'},{icon:Shield,title:'Discreet Security',desc:'Low-profile protection coordinated with police. No disruption to worship.'}].map(item => (
            <div key={item.title} className="glass rounded-3xl p-8"><item.icon className="w-12 h-12 text-faith-gold mb-6" /><h3 className="text-2xl font-semibold mb-3">{item.title}</h3><p className="text-gray-400">{item.desc}</p></div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-center mb-6">Crowd Intelligence Demo</h2>
          <p className="text-center text-gray-400 mb-8">Describe a gathering. Receive density risk and steward recommendations.</p>
          <div className="glass rounded-3xl p-8">
            <textarea value={crowdInput} onChange={(e) => setCrowdInput(e.target.value)} placeholder="e.g. Sunday service, 800 people, main hall with two exits, children’s programme..." className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-sm h-28 focus:outline-none focus:border-faith-gold/50 mb-4" />
            <button onClick={analyseCrowd} disabled={analysing} className="bg-faith-gold text-black px-6 py-3 rounded-full font-semibold hover:bg-faith-soft transition disabled:opacity-50">{analysing ? 'Analysing...' : 'Analyse Gathering'}</button>
            {crowdResult && (
              <div className="mt-6 bg-black/30 rounded-2xl p-5 border border-faith-gold/20">
                <div className="text-faith-gold font-semibold mb-2">{crowdResult.density} • {crowdResult.confidence}% confidence</div>
                <p className="text-sm text-gray-300 mb-2">{crowdResult.risk}</p>
                <p className="text-sm text-gray-400">{crowdResult.recommendation}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-faith-navy/40">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-display font-bold mb-6">Partner With FAITHGUARD</h2>
          <p className="text-xl text-gray-400 mb-10">Places of worship and pilgrimage operators of every tradition.</p>
          <div className="glass rounded-3xl p-8 md:p-12">
            <form className="space-y-4 text-left max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Organisation / Place of Worship" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-faith-gold/50" />
              <input placeholder="Your Name & Role" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-faith-gold/50" />
              <input placeholder="Email" type="email" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-faith-gold/50" />
              <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-faith-gold/50 text-gray-300"><option>Tradition</option><option>Christian</option><option>Muslim</option><option>Hindu</option><option>Buddhist</option><option>Jewish</option><option>Sikh</option><option>Baháʼí</option><option>Jain</option><option>Other</option></select>
              <textarea placeholder="Tell us about your gatherings" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 h-24 focus:outline-none focus:border-faith-gold/50" />
              <button type="submit" className="w-full bg-faith-gold text-black py-4 rounded-full font-bold text-lg hover:bg-faith-soft transition glow-gold">Request Discussion</button>
            </form>
          </div>
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center text-sm text-gray-400">
            <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> partners@faithguard.africa</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +254 700 000 000</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Global</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12 px-6 text-center text-sm text-gray-500">
        <div className="max-w-6xl mx-auto"><div className="text-2xl font-display font-bold text-white mb-2">FAITHGUARD</div><p>All traditions. One standard of care.</p><p className="mt-4">© {new Date().getFullYear()} FAITHGUARD.</p></div>
      </footer>
    </div>
  );
}
