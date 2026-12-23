import Link from 'next/link';
import { ArrowLeft, Shield, Users, Lock } from 'lucide-react';

export default function Compliance() {
  return (
    <div className="min-h-screen bg-faith-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-faith-gold hover:underline"><ArrowLeft className="w-4 h-4" /> Back</Link>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-8">Trust & Compliance</h1>
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 flex gap-4"><Shield className="w-8 h-8 text-faith-gold flex-shrink-0" /><div><h3 className="text-xl font-semibold mb-2">Licensed & Coordinated</h3><p className="text-gray-300">Operations follow PSRA requirements and are coordinated with the National Police Service and local authorities.</p></div></div>
          <div className="glass rounded-2xl p-6 flex gap-4"><Users className="w-8 h-8 text-faith-gold flex-shrink-0" /><div><h3 className="text-xl font-semibold mb-2">Child Safeguarding</h3><p className="text-gray-300">Strict protocols for child check-in, collection, and supervision. No system is used without appropriate consent and oversight.</p></div></div>
          <div className="glass rounded-2xl p-6 flex gap-4"><Lock className="w-8 h-8 text-faith-gold flex-shrink-0" /><div><h3 className="text-xl font-semibold mb-2">Respect & Neutrality</h3><p className="text-gray-300">FAITHGUARD does not favour any tradition. All faiths are treated with equal respect. Data is handled under ODPC principles.</p></div></div>
        </div>
      </div>
    </div>
  );
}
