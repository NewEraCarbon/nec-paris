import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Confidentialite() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 relative">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative z-10 max-w-[900px] mx-auto px-6">
        
        {/* Redirection vers l'accueil */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-azeret text-xs uppercase text-zinc-500 hover:text-white transition-colors mb-12 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>[ Retour à l'Accueil ]</span>
        </button>

        <div className="border-b border-white/10 pb-6 mb-12">
          <h1 className="text-3xl md:text-4xl font-heming font-black uppercase tracking-tight">Politique de Confidentialité</h1>
        </div>

        <div className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed space-y-10">
          
          <p>
            NEC Store (SAS, siège à Paris) attache la plus grande importance à la protection de vos données personnelles. 
            La présente politique décrit, conformément au Règlement (UE) 2016/679 (RGPD) et à la loi n° 78-17 dite « Informatique et Libertés », 
            les traitements mis en œuvre.
          </p>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Responsable du traitement</h2>
            <p>NEC Store, contact@necparis.com.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Données collectées</h2>
            <p>
              Identité (prénom, nom), coordonnées (e-mail, adresse postale, téléphone), informations de commande, historique d’achat, 
              données de connexion (adresse IP, logs techniques), préférences communiquées via formulaire ou newsletter.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Finalités et bases légales</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong className="text-zinc-300">Exécution du contrat :</strong> gestion des commandes, livraisons, facturation, garanties (article 6.1.b RGPD).</li>
              <li><strong className="text-zinc-300">Obligations légales :</strong> conservation comptable et fiscale (article 6.1.c RGPD).</li>
              <li><strong className="text-zinc-300">Intérêt légitime :</strong> prévention de la fraude, sécurité du site, amélioration de l’expérience (article 6.1.f RGPD).</li>
              <li><strong className="text-zinc-300">Consentement :</strong> newsletter, cookies de mesure d’audience non essentiels (article 6.1.a RGPD).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Durées de conservation</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong className="text-zinc-300">Données client :</strong> pendant la durée de la relation commerciale puis trois (3) ans à des fins de prospection.</li>
              <li><strong className="text-zinc-300">Données comptables :</strong> dix (10) ans (obligation légale).</li>
              <li><strong className="text-zinc-300">Cookies de mesure d’audience :</strong> treize (13) mois maximum.</li>
              <li><strong className="text-zinc-300">Logs techniques :</strong> douze (12) mois.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Destinataires</h2>
            <p>
              Les données sont destinées aux services internes de NEC Store et, le cas échéant, à nos sous-traitants (hébergeur cloud européen, 
              prestataire de paiement certifié PCI-DSS, transporteurs, plateforme e-mail). Aucune donnée n’est vendue à des tiers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Transferts hors UE</h2>
            <p>
              Les données sont stockées dans l’Union européenne. En cas de transfert exceptionnel hors UE, celui-ci est encadré par les 
              clauses contractuelles types de la Commission européenne.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Sécurité</h2>
            <p>
              NEC Store mettre tout en œuvre et déploie des mesures techniques et organisationnelles appropriées pour protéger vos données (chiffrement TLS, 
              contrôle d’accès, journalisation, sauvegardes chiffrées).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">Vos droits</h2>
            <p>
              Vous disposez des droits d’accès, de rectification, d’effacement, d’opposition, de limitation, de portabilité, ainsi que du droit de définir 
              des directives post-mortem. Vous pouvez exercer ces droits à tout moment en écrivant à <span className="text-zinc-300">contact@necparis.com</span> avec un justificatif d’identité. 
              Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}