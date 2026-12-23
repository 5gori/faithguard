import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const faiths = [
  { name: 'Christianity', summary: 'Global tradition centred on the life and teachings of Jesus. Large weekly and festival gatherings require structured crowd and child-safety planning.' },
  { name: 'Islam', summary: 'Congregational prayer and pilgrimage are central. Mosques and Hajj-related sites manage some of the world’s largest recurring crowds.' },
  { name: 'Hinduism', summary: 'Diverse temple and festival traditions. Major processions and celebrations draw dense gatherings that benefit from steward networks.' },
  { name: 'Buddhism', summary: 'Monastic and lay communities gather for teaching and practice. Retreats and festivals need calm, well-managed environments.' },
  { name: 'Judaism', summary: 'Synagogue life and high holy days create concentrated attendance. Child safety and orderly movement are long-standing priorities.' },
  { name: 'Sikhism', summary: 'Gurdwara gatherings include communal meals. Equality and service shape how large events are organised and protected.' },
  { name: 'Other Traditions', summary: 'Baháʼí, Jain, indigenous, and many other paths also gather. Each benefits from respectful, professional safety support.' },
];

export default function FaithsPage() {
  return (
    <div className="min-h-screen bg-faith-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-faith-gold hover:underline"><ArrowLeft className="w-4 h-4" /> Back to FAITHGUARD</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">Faith Traditions</h1>
        <p className="text-gray-400 mb-12 text-lg">FAITHGUARD works with every tradition. Below are brief, neutral overviews focused on gathering and safety relevance.</p>
        <div className="space-y-6">
          {faiths.map((f) => (
            <div key={f.name} className="glass rounded-2xl p-6">
              <h2 className="text-2xl font-semibold text-faith-gold mb-2">{f.name}</h2>
              <p className="text-gray-300">{f.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
