
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chats et Chiens à Adopter en France | Le Petit Monde des Chatons",
  description:
    "Découvrez nos chats, chatons, chiens et chiots à adopter pour les familles en France. Consultez les profils de nos animaux et contactez-nous pour connaître les disponibilités et les modalités d'adoption.",
  alternates: {
    canonical: "/adoption-france",
  },
  openGraph: {
    title: "Chats et Chiens à Adopter en France",
    description:
      "Découvrez nos chats, chatons, chiens et chiots proposés à l'adoption pour les familles en France.",
    url: "https://lepetitmondedeschatschiens.com/adoption-france",
    type: "website",
  },
};

export default function AdoptionFrancePage() {
  return (
    <main className="min-h-screen bg-[#f8f4ed] text-[#302720]">
      <header className="bg-[#302720] px-6 py-8 text-center text-white">
        <a
          href="/"
          className="font-serif text-2xl font-bold text-[#f4d9ae]"
        >
          Le Petit Monde des Chatons
        </a>
        <p className="mt-2 text-sm text-white/80">
          Chats et chiens à adopter
        </p>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#98744a]">
          Adoption de chats et de chiens en France
        </p>

        <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
          Chats, chatons, chiens et chiots à adopter en France
        </h1>

        <p className="mt-6 text-lg leading-8 text-[#66594c]">
          Vous recherchez un chaton à adopter, un chat adulte ou un
          chien pour agrandir votre famille ? Le Petit Monde des Chatons
          vous propose de découvrir différents compagnons présentés
          sur notre site et de vous renseigner sur les possibilités
          d'adoption pour les familles vivant en France.
        </p>

        <div className="my-10 rounded-2xl bg-white p-7 shadow-sm">
          <h2 className="font-serif text-2xl">
            Découvrez nos animaux à adopter
          </h2>

          <p className="mt-4 leading-8 text-[#66594c]">
            Chaque animal possède son caractère, ses habitudes et
            ses besoins. Que vous souhaitiez accueillir un chaton,
            adopter un chat adulte, ou découvrir nos chiens et chiots,
            prenez le temps de consulter les présentations disponibles.
          </p>

          <p className="mt-4 leading-8 text-[#66594c]">
            Les photos et les descriptions vous permettent de mieux
            connaître nos compagnons. Pour chaque animal qui vous
            intéresse, contactez-nous afin de vérifier sa disponibilité
            et d'obtenir des informations complémentaires.
          </p>

          <a
            href="/#animaux"
            className="mt-6 inline-flex rounded-full bg-[#302720] px-7 py-3 font-semibold text-white transition hover:bg-[#594638]"
          >
            Voir les animaux disponibles
          </a>
        </div>

        <h2 className="font-serif text-2xl">
          Comment adopter un chat ou un chien en France ?
        </h2>

        <p className="mt-4 leading-8 text-[#66594c]">
          Vous pouvez commencer par consulter les profils des animaux
          présentés sur notre site. Lorsque vous trouvez un compagnon
          qui vous intéresse, contactez notre équipe pour demander
          des renseignements sur son âge, son caractère, ses besoins
          et sa disponibilité.
        </p>

        <p className="mt-4 leading-8 text-[#66594c]">
          Les informations concernant les conditions d'adoption,
          les éventuelles démarches et les possibilités de transport
          sont à confirmer avec notre équipe selon chaque situation.
          Nous vous invitons à poser toutes vos questions avant
          de prendre votre décision.
        </p>

        <h2 className="mt-10 font-serif text-2xl">
          Bien préparer l'arrivée de votre nouvel animal
        </h2>

        <p className="mt-4 leading-8 text-[#66594c]">
          Accueillir un animal demande du temps, de la patience
          et de la préparation. Avant une adoption, pensez à aménager
          un espace confortable, à prévoir les accessoires nécessaires
          et à vous assurer que votre environnement convient à ses
          besoins.
        </p>

        <p className="mt-4 leading-8 text-[#66594c]">
          Une adoption responsable repose sur un engagement durable.
          Il est important de choisir un compagnon dont le caractère,
          les besoins et le mode de vie correspondent à votre foyer.
        </p>

        <div className="my-12">
          <h2 className="font-serif text-2xl">
            Questions fréquentes sur l'adoption en France
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-lg">
                Où trouver des chats et chatons à adopter en France ?
              </h3>
              <p className="mt-2 leading-8 text-[#66594c]">
                Consultez les animaux présentés sur Le Petit Monde
                des Chatons. Vous pouvez nous contacter pour connaître
                les chats et chatons disponibles et obtenir leurs
                informations.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Peut-on se renseigner sur l'adoption d'un chien ou d'un chiot ?
              </h3>
              <p className="mt-2 leading-8 text-[#66594c]">
                Oui. Notre site présente également des chiens et des
                chiots proposés à l'adoption. Contactez-nous pour
                connaître les profils disponibles et leurs besoins.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Comment connaître les conditions d'adoption ?
              </h3>
              <p className="mt-2 leading-8 text-[#66594c]">
                Chaque projet doit être étudié selon l'animal concerné.
                Contactez notre équipe pour obtenir des renseignements
                sur les conditions, les démarches et les modalités
                éventuelles.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Comment savoir si un animal est toujours disponible ?
              </h3>
              <p className="mt-2 leading-8 text-[#66594c]">
                Les disponibilités peuvent évoluer. Le plus simple
                est de nous contacter directement pour obtenir
                une confirmation avant de commencer les démarches.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-[#302720] p-8 text-center text-white">
          <h2 className="font-serif text-2xl text-[#f4d9ae]">
            Vous souhaitez adopter en France ?
          </h2>

          <p className="mt-4 leading-7 text-white/85">
            Vous avez repéré un chat, un chaton, un chien ou un chiot
            qui vous intéresse ? Contactez notre équipe pour obtenir
            davantage d'informations et discuter de votre projet
            d'adoption.
          </p>

          <a
            href="/#contact"
            className="mt-6 inline-flex rounded-full bg-[#f2d09e] px-8 py-3 font-bold text-[#302720] transition hover:bg-[#ffe6bd]"
          >
            Nous contacter
          </a>
        </div>

        <div className="mt-12 border-t border-[#dfd3c4] pt-8">
          <h2 className="font-serif text-xl">
            Découvrez également nos autres pages d'adoption
          </h2>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a href="/adoption-belgique" className="underline hover:text-[#98744a]">
              Adoption en Belgique
            </a>
            <a href="/adoption-suisse" className="underline hover:text-[#98744a]">
              Adoption en Suisse romande
            </a>
            <a href="/adoption-luxembourg" className="underline hover:text-[#98744a]">
              Adoption au Luxembourg
            </a>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-[#806f5d]">
          <a href="/" className="underline hover:text-[#302720]">
            Retour à la page d'accueil
          </a>
        </p>
      </section>
    </main>
  );
}
