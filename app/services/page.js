import Link from 'next/link';
import { ArrowLeft, Users, Heart, Shield, Camera } from 'lucide-react';

export default function Services() {
  return (
    <div className="min-h-screen bg-faith-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-faith-gold hover:underline"><ArrowLeft className="w-4 h-4" /> Back</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">Services</h1>
        <p className="text-gray-400 mb-12 text-lg">Specialised support for the realities of faith gatherings.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {[{icon:Users,title:'Crowd & Exit Management',desc:'Steward training, density awareness, and planned dismissal so large services and festivals move safely.'},{icon:Heart,title:'Child Safeguarding',desc:'Check-in, collection points, and trained personnel so children remain accounted for throughout the gathering.'},{icon:Shield,title:'Discreet Event Security',desc:'Low-profile protection for offerings, medical response, and high-attendance occasions. Always coordinated with police.'},{icon:Camera,title:'Pilgrimage & Festival Packages',desc:'Structured support for multi-day or high-volume events, including volunteer steward networks.'}].map(s => (
            <div key={s.title} className="glass rounded-3xl p-8"><s.icon className="w-10 h-10 text-faith-gold mb-4" /><h3 className="text-2xl font-semibold mb-3">{s.title}</h3><p className="text-gray-300">{s.desc}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}
