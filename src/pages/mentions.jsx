import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function MentionsLegales() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#111213] text-white pt-32 pb-20 relative">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative z-10 max-w-[900px] mx-auto px-6">
        
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-azeret text-xs uppercase text-zinc-500 hover:text-white transition-colors mb-12 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>[ Retour à l'accueil ]</span>
        </button>

        <div className="border-b border-white/10 pb-6 mb-12">
          <h1 className="text-3xl md:text-4xl font-heming font-black uppercase tracking-tight">Mentions Légales</h1>
        </div>

        <div className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed space-y-10">
          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">01. ÉDITEUR DU SITE</h2>
            <p>
              NEC Store, Société par Actions Simplifiée (SAS) au capital social de 1 000€, immatriculée au RCS de Créteil sous le numéro SIREN 105 533 905.<br />
              Siège social : 15 rue du Val d'Osne, 94410 Saint-Maurice, France.<br />
              Adresse e-mail : <span className="text-zinc-300">contact@necparis.com</span><br />
              Directeurs de la publication : Noa, Basile et Martino, cofondateurs.
            </p>
          </section>
          
          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">02. HÉBERGEMENT</h2>
            <p>
              Le site est hébergé par : Vercel Inc., 340 Pine Street Suite 701, San Francisco, CA 94104, États-Unis.<br />
              Site web : <span className="text-zinc-300">vercel.com</span>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">03. PROPRIÉTÉ INTELLECTUELLE</h2>
            <p>
              L’ensemble des éléments du site (textes, photographies, logos, illustrations, vidéos, design, code source) 
              est la propriété exclusive de NEC Store ou de ses partenaires et est protégé par les lois françaises et internationales 
              relatives à la propriété intellectuelle. Toute reproduction, représentation, modification ou exploitation, totale ou partielle, 
              sans autorisation écrite préalable est strictement interdite et constitue une contrefaçon sanctionnée par les articles L. 335-2 
              et suivants du Code de la propriété intellectuelle.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">04. RESPONSABILITÉ</h2>
            <p>
              NEC Store met tout en œuvre pour fournir des informations exactes et à jour. NEC Store ne saurait être tenue responsable des erreurs, 
              omissions ou défauts d’actualisation, ni des dommages directs ou indirects résultant de l’accès au site, de son utilisation ou de 
              l’impossibilité d’y accéder. L’utilisateur reconnaît utiliser le site sous sa seule responsabilité.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">05. LIENS EXTERNES</h2>
            <p>
              Le site peut contenir des liens vers des ressources externes. NEC Store n’exerce aucun contrôle sur ces ressources et décline toute 
              responsabilité quant à leur contenu.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">06. MÉDIATION DE LA CONSOMMATION</h2>
            <p>
              Conformément à l’article L. 612-1 du Code de la consommation, tout consommateur a le droit de recourir gratuitement à un médiateur 
              de la consommation en vue de la résolution amiable d’un litige l’opposant à NEC Store. <br />
              Médiateur compétent : CMAP, 39 avenue Franklin D. Roosevelt, 75008 Paris.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">07. DROIT APPLICABLE</h2>
            <p>
              Le présent site est soumis au droit français. Tout litige relatif à son utilisation relève de la compétence exclusive des tribunaux français.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}