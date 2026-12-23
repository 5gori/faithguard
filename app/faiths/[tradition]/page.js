'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Play } from 'lucide-react';

const traditions = {
  christianity: { name: 'Christianity', history: 'Rooted in the life and teachings of Jesus of Nazareth in the 1st century CE. Spread globally through diverse denominations.', episodes: [{ season: 1, title: 'The Early Community', parts: ['A small group gathers after the events in Jerusalem.', 'They share meals and care for one another.', 'The message begins to travel beyond the city.'] }, { season: 2, title: 'Growth and Challenge', parts: ['Communities form in different cities.', 'Leaders write letters of guidance.', 'The tradition faces both acceptance and difficulty.'] }, { season: 3, title: 'Global Presence', parts: ['The faith reaches many cultures.', 'Different expressions of worship develop.', 'Large gatherings become a regular part of life.'] }] },
  islam: { name: 'Islam', history: 'Emerged in 7th-century Arabia. Centres on the Quran and the example of the Prophet Muhammad. Friday prayer and Hajj are major gatherings.', episodes: [{ season: 1, title: 'The First Community', parts: ['A message of monotheism is shared in Mecca.', 'Early followers face hardship and move to Medina.', 'A community of mutual support is established.'] }, { season: 2, title: 'Expansion', parts: ['The tradition spreads across regions.', 'Mosques become centres of prayer and learning.', 'Pilgrimage brings people together from many lands.'] }, { season: 3, title: 'Living Practice', parts: ['Daily and weekly prayer structures community life.', 'Large congregations require careful organisation.', 'Care for neighbours remains central.'] }] },
  hinduism: { name: 'Hinduism', history: 'One of the world’s oldest living traditions, developing over millennia on the Indian subcontinent.', episodes: [{ season: 1, title: 'Ancient Roots', parts: ['Sacred texts and oral traditions take shape.', 'Ritual and philosophy develop side by side.', 'Temple life begins to organise community.'] }, { season: 2, title: 'Festivals and Devotion', parts: ['Major festivals draw large numbers.', 'Processions and temple gatherings become central.', 'Stories of deities are retold across generations.'] }, { season: 3, title: 'Global Diaspora', parts: ['Communities form around the world.', 'Temples serve as cultural and spiritual homes.', 'Large celebrations require thoughtful crowd care.'] }] },
  buddhism: { name: 'Buddhism', history: 'Founded by Siddhartha Gautama in northern India. Emphasises mindfulness and compassion.', episodes: [{ season: 1, title: 'The Teacher', parts: ['A prince leaves palace life in search of understanding.', 'After deep reflection he begins to teach.', 'The first community of monks and lay followers forms.'] }, { season: 2, title: 'Spread Across Asia', parts: ['Teachings travel along trade routes.', 'Different schools emphasise different practices.', 'Monasteries become centres of learning.'] }, { season: 3, title: 'Practice Today', parts: ['Retreats and festivals gather large numbers.', 'Mindfulness practices reach new audiences.', 'Calm, well-managed spaces support the tradition.'] }] },
  judaism: { name: 'Judaism', history: 'Ancient monotheistic tradition. Synagogue life and festivals have sustained communities through centuries.', episodes: [{ season: 1, title: 'Covenant and Community', parts: ['Stories of origin and covenant are preserved.', 'Law and ethics shape daily life.', 'Gathering for study and prayer becomes central.'] }, { season: 2, title: 'Diaspora and Continuity', parts: ['Communities maintain tradition in many lands.', 'Synagogues serve as places of worship and learning.', 'Festivals mark the calendar year.'] }, { season: 3, title: 'Modern Gathering', parts: ['High holy days draw concentrated attendance.', 'Child education and safety are long-standing priorities.', 'Orderly movement supports communal life.'] }] },
  sikhism: { name: 'Sikhism', history: 'Founded in the 15th century in the Punjab. Centres on equality, service, and the teachings of the Gurus.', episodes: [{ season: 1, title: 'The First Teacher', parts: ['Guru Nanak travels and shares a message of oneness.', 'Equality of all people is emphasised.', 'A community of shared practice begins.'] }, { season: 2, title: 'The Gurdwaras', parts: ['Places of worship welcome everyone.', 'Langar (communal meal) expresses service.', 'Large gatherings require orderly care.'] }, { season: 3, title: 'Global Community', parts: ['Sikh communities thrive worldwide.', 'Festivals bring people together.', 'Service and safety go hand in hand.'] }] },
  bahai: { name: 'Baháʼí', history: 'Founded in the 19th century. Emphasises the unity of humanity and of religion.', episodes: [{ season: 1, title: 'Origins', parts: ['A new message of unity emerges.', 'Early followers face significant challenges.', 'The community organises around shared principles.'] }, { season: 2, title: 'Global Growth', parts: ['The tradition spreads to many countries.', 'Houses of worship are established.', 'Devotional gatherings remain central.'] }] },
  jainism: { name: 'Jainism', history: 'Ancient Indian tradition emphasising non-violence toward all living beings.', episodes: [{ season: 1, title: 'Path of Non-Violence', parts: ['Teachers emphasise care for all life.', 'Monastic and lay communities develop.', 'Temples become places of reflection.'] }, { season: 2, title: 'Community Life', parts: ['Festivals draw families together.', 'Ethical living shapes daily practice.', 'Orderly gatherings support the tradition.'] }] },
};

export default function FaithDetail({ params }) {
  const tradition = traditions[params.tradition] || traditions.christianity;
  const [activeSeason, setActiveSeason] = useState(0);
  const [activePart, setActivePart] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActivePart((p) => {
        const season = tradition.episodes[activeSeason];
        if (p < season.parts.length - 1) return p + 1;
        if (activeSeason < tradition.episodes.length - 1) {
          setActiveSeason((s) => s + 1);
          return 0;
        }
        setPlaying(false);
        return p;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [playing, activeSeason, tradition]);

  const season = tradition.episodes[activeSeason];

  return (
    <div className="min-h-screen bg-faith-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-faith-gold hover:underline"><ArrowLeft className="w-4 h-4" /> Back to FAITHGUARD</Link>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-4">{tradition.name}</h1>
        <p className="text-gray-400 mb-10 leading-relaxed">{tradition.history}</p>
        <div className="glass rounded-3xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Story Episodes</h2>
            <button onClick={() => setPlaying(!playing)} className="flex items-center gap-2 bg-faith-gold text-black px-5 py-2 rounded-full font-semibold text-sm"><Play className="w-4 h-4" /> {playing ? 'Pause' : 'Play Through'}</button>
          </div>
          <div className="flex gap-2 mb-6 flex-wrap">
            {tradition.episodes.map((ep, i) => (
              <button key={i} onClick={() => { setActiveSeason(i); setActivePart(0); setPlaying(false); }} className={`px-4 py-2 rounded-full text-sm ${activeSeason === i ? 'bg-faith-gold text-black' : 'bg-white/10'}`}>Season {ep.season}</button>
            ))}
          </div>
          <h3 className="text-xl font-semibold text-faith-gold mb-4">{season.title}</h3>
          <div className="space-y-3">
            {season.parts.map((part, i) => (
              <div key={i} className={`p-4 rounded-xl transition ${i === activePart ? 'bg-faith-gold/20 border border-faith-gold/40' : 'bg-black/20'}`}>
                <span className="text-xs text-faith-gold">Part {i + 1}</span>
                <p className="mt-1">{part}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
