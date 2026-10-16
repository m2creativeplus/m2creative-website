import PageHero from "@/components/PageHero";
import Link from "next/link";

export default function PartnersPage() {
  const clients = [
    { name: "Somaliland Civil Service Commission", sector: "Government Administration" },
    { name: "Ministry of Information", sector: "Communications" },
    { name: "Electoral Commission", sector: "Democratic Institutions" },
    { name: "Ministry of Transport", sector: "Infrastructure" },
    { name: "Sports Commission", sector: "Youth & Development" },
    { name: "Immigration Department", sector: "Border Security" },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHero
        title="Our Engagements"
        subtitle="Trusted by leading institutions to deliver exceptional strategy and design."
        breadcrumbs={[{ label: "About M2", href: "/about/m2" }, { label: "Engagements" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Institutional Partners</h2>
          <p className="text-xl text-neutral-600 leading-relaxed">
            We have a proven track record of delivering critical infrastructure, 
            communication strategies, and brand identities for government and 
            corporate organizations across Somaliland.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-neutral-50 border border-neutral-100 p-8 rounded-xl hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between h-48"
            >
              <div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{client.name}</h3>
                <p className="text-[#b78327] font-medium text-sm tracking-wide uppercase">{client.sector}</p>
              </div>
              <div className="h-1 w-12 bg-neutral-200 mt-auto rounded-full"></div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 p-12 bg-neutral-900 rounded-2xl text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Start a Conversation</h3>
            <p className="text-neutral-400 max-w-2xl mx-auto mb-8">
                Whether you need a complete institutional digital transformation, a new brand identity, or strategic consulting, we are ready to help.
            </p>
            <Link 
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-sm text-neutral-900 bg-[#b78327] hover:bg-[#c99538] transition-colors uppercase tracking-wider"
            >
                Discuss Your Project
            </Link>
        </div>
      </div>
    </div>
  );
}
