import Link from 'next/link';
import { ArrowLeft, Camera, Users, Heart } from 'lucide-react';

export default function Technology() {
  return (
    <div className="min-h-screen bg-faith-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-faith-gold hover:underline"><ArrowLeft className="w-4 h-4" /> Back</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">Technology Layer</h1>
        <p className="text-gray-400 mb-12">Quiet intelligence that supports human stewards and leaders.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {[{icon:Camera,title:'Crowd & Child Vision',desc:'Imagery analysed for density and for child-check-in support. Used only with consent and for safety purposes.'},{icon:Users,title:'Steward Coordination',desc:'Structured alerts and radio/panic channels so teams respond without disrupting worship or ritual.'},{icon:Heart,title:'Incident Trends',desc:'Historical patterns help leaders plan exits, medical points, and child-collection areas more effectively.'}].map(t => (
            <div key={t.title} className="glass rounded-3xl p-8"><t.icon className="w-10 h-10 text-faith-gold mb-4" /><h3 className="text-2xl font-semibold mb-3">{t.title}</h3><p className="text-gray-300">{t.desc}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}
