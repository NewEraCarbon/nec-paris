import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function CGV() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 relative">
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
          <h1 className="text-3xl md:text-4xl font-heming font-black uppercase tracking-tight">Conditions Générales de Vente</h1>
        </div>

        <div className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed space-y-10">
          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">01. OBJET ET CHAMP D’APPLICATION</h2>
            <p>
              Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre NEC Store, SAS au capital social de 1 000€ 
              dont le siège est situé à Paris (France), et toute personne physique ou morale procédant à un achat sur le site necstore.com. 
              Toute commande implique l’acceptation pleine et entière, sans réserve, des présentes CGV par le client.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">02. PRODUITS</h2>
            <p>
              Les produits proposés sont des composants vélo en fibre de carbone, sélectionnés et testés par NEC Store. Les caractéristiques essentielles 
              (dimensions, poids, matériaux, normes applicables) sont décrites sur chaque fiche produit. Les photographies sont fournies à titre illustratif 
              et n’engagent pas NEC Store en cas de différence mineure d’aspect.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">03. PRIX</h2>
            <p>
              Les prix sont indiqués en euros, toutes taxes comprises (TTC), hors frais de livraison. NEC Store se réserve le droit de modifier ses prix à tout moment ; 
              les produits seront facturés sur la base des tarifs en vigueur au moment de la validation de la commande.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">04. COMMANDE ET CONCLUSION DU CONTRAT</h2>
            <p>
              La vente est considérée comme conclue à la réception par le client de la confirmation de commande envoyée par NEC Store par e-mail. 
              NEC Store se réserve le droit de refuser ou d’annuler toute commande en cas de litige existant, défaut de paiement, suspicion de fraude, ou indisponibilité du produit.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">05. PAIEMENT</h2>
            <p>
              Le paiement s’effectue par carte bancaire via un prestataire certifié PCI-DSS, ou par tout autre moyen indiqué. Les transactions sont sécurisées par chiffrement SSL. 
              NEC Store ne stocke aucune donnée de carte bancaire.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">06. LIVRAISON</h2>
            <p>
              Les commandes sont expédiées en France métropolitaine et dans l’Union européenne sous 48 à 72 heures ouvrées, sous réserve de disponibilité. Les délais sont communiqués à titre indicatif. 
              Tout retard raisonnable ne pourra donner lieu à indemnisation. Le transfert des risques s’opère à la remise du colis au transporteur.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">07. DROIT DE RÉTRACTATION</h2>
            <p>
              Conformément aux articles L. 221-18 et suivants du Code de la consommation, le client consommateur dispose d’un délai de quatorze (14) jours à compter de la réception du produit pour exercer son droit de rétractation, sans avoir à motiver sa décision. Le produit doit être retourné neuf, complet, dans son emballage d’origine et non monté. Les frais de retour sont à la charge du client. Le remboursement intervient dans un délai de 14 jours à compter de la réception du produit en bon état.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">08. GARANTIES LÉGALES ET COMMERCIALES</h2>
            <p>
              Tous les produits bénéficient de la garantie légale de conformité (articles L. 217-3 et suivants du Code de la consommation) et de la garantie contre les vices cachés (articles 1641 et suivants du Code civil). Les produits carbone bénéficient en outre d’une garantie commerciale de deux (2) ans contre les défauts de fabrication, hors usure normale, mauvais montage, chocs ou utilisation non conforme à la destination du produit.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">09. LIMITATION DE RESPONSABILITÉ</h2>
            <p>
              La responsabilité de NEC Store est strictement limitée au montant de la commande concernée. NEC Store ne saurait être tenue responsable : 
              (i) des dommages résultant d’un montage non-conforme ou réalisé hors d’un atelier qualifié, 
              (ii) d’une utilisation en compétition non couverte par les normes EN 14781 ou ISO 4210, 
              (iii) d’un cas de force majeure, 
              (iv) des dommages indirects (perte d’exploitation, perte de chance, préjudice moral).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">10. DONNÉES PERSONNELLES</h2>
            <p>
              Les données collectées sont traitées conformément à notre politique de confidentialité (RGPD). Le client dispose à tout moment des droits d’accès, rectification, suppression, opposition et portabilité.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-heming font-bold uppercase tracking-wide text-md">11. LOI APPLICABLE ET LITIGES</h2>
            <p>
              Les présentes CGV sont régies par le droit français. En cas de litige, une solution amiable sera recherchée avant toute action judiciaire. À défaut, et conformément à l’article L. 612-1 du Code de la consommation, le client peut saisir gratuitement le médiateur de la consommation (CMAP). À défaut d’accord, les tribunaux français seront seuls compétents.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}