
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chats et Chiens à Adopter en Belgique | Le Petit Monde des Chatons",
  description:
    "Découvrez nos chats, chatons, chiens et chiots à adopter pour les familles en Belgique. Consultez les profils de nos animaux et contactez-nous pour connaître les disponibilités et les modalités d'adoption.",
  alternates: {
    canonical: "/adoption-belgique",
  },
  openGraph: {
    title: "Chats et Chiens à Adopter en Belgique",
    description:
      "Découvrez nos chats, chatons, chiens et chiots proposés à l'adoption pour les familles en Belgique.",
    url: "https://lepetitmondedeschatschiens.com/adoption-belgique",
    type: "website",
  },
};

export default function AdoptionBelgiquePage() {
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
          Adoption de chats et de chiens en Belgique
        </p>

        <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
          Chats, chatons, chiens et chiots à adopter en Belgique
        </h1>

        <p className="mt-6 text-lg leading-8 text-[#66594c]">
          Vous vivez en Belgique et souhaitez accueillir un nouvel
          compagnon dans votre famille ? Le Petit Monde des Chatons
          vous invite à découvrir les chats, chatons, chiens et chiots
          présentés sur notre site et à vous renseigner sur les
          possibilités d'adoption pour les familles belges.
        </p>

        <div className="my-10 rounded-2xl bg-white p-7 shadow-sm">
          <h2 className="font-serif text-2xl">
            Découvrez nos animaux à adopter
          </h2>

          <p className="mt-4 leading-8 text-[#66594c]">
            Chaque animal possède son caractère, ses habitudes et
            ses besoins. Que vous souhaitiez adopter un chaton,
            accueillir un chat adulte ou découvrir nos chiens et
            chiots, prenez le temps de consulter les présentations
            disponibles sur notre site.
          </p>

          <p className="mt-4 leading-8 text-[#66594c]">
            Les photos et les descriptions vous aident à découvrir
            nos compagnons. Pour chaque animal qui vous intéresse,
            contactez-nous afin de vérifier sa disponibilité et
            d'obtenir des informations complémentaires.
          </p>

          <a
            href="/#animaux"
            className="mt-6 inline-flex rounded-full bg-[#302720] px-7 py-3 font-semibold text-white transition hover:bg-[#594638]"
          >
            Voir les animaux disponibles
          </a>
        </div>

        <h2 className="font-serif text-2xl">
          Comment adopter un chat ou un chien en Belgique ?
        </h2>

        <p className="mt-4 leading-8 text-[#66594c]">
          Commencez par consulter les profils des animaux présentés
          sur notre site. Si l'un de nos compagnons retient votre
          attention, contactez notre équipe pour demander des
          renseignements sur son âge, son caractère, ses besoins
          et sa disponibilité.
        </p>

        <p className="mt-4 leading-8 text-[#66594c]">
          Les conditions d'adoption, les éventuelles démarches
          administratives et les possibilités de transport doivent
          être confirmées avec notre équipe selon chaque situation.
          N'hésitez pas à poser vos questions avant de prendre
          votre décision.
        </p>

        <h2 className="mt-10 font-serif text-2xl">
          Préparer l'arrivée de votre animal en Belgique
        </h2>

        <p className="mt-4 leading-8 text-[#66594c]">
          Avant d'accueillir un chat ou un chien, prenez le temps
          de préparer votre logement. Prévoyez un espace confortable,
          les accessoires nécessaires et un environnement adapté
          aux besoins de votre futur compagnon.
        </p>

        <p className="mt-4 leading-8 text-[#66594c]">
          Une adoption responsable demande du temps, de la patience
          et un engagement durable. Choisissez un animal dont le
          caractère et les besoins correspondent à votre mode de vie
          et à votre foyer.
        </p>

        <div className="my-12">
          <h2 className="font-serif text-2xl">
            Questions fréquentes sur l'adoption en Belgique
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-semibold text-lg">
                Où trouver des chats et chatons à adopter en Belgique ?
              </h3>
              <p className="mt-2 leading-8 text-[#66594c]">
                Consultez les profils des animaux présentés sur
                Le Petit Monde des Chatons. Contactez-nous pour
                connaître les chats et chatons disponibles et
                obtenir davantage d'informations.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Peut-on adopter un chien ou un chiot en Belgique ?
              </h3>
              <p className="mt-2 leading-8 text-[#66594c]">
                Notre site présente également des chiens et des
                chiots proposés à l'adoption. Contactez notre
                équipe pour découvrir les profils disponibles
                et connaître leurs besoins.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Comment connaître les conditions d'adoption ?
              </h3>
              <p className="mt-2 leading-8 text-[#66594c]">
                Les conditions et les démarches peuvent dépendre
                de chaque situation. Contactez notre équipe pour
                obtenir des renseignements avant de poursuivre
                votre projet d'adoption.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Les familles francophones de Belgique peuvent-elles vous contacter ?
              </h3>
              <p className="mt-2 leading-8 text-[#66594c]">
                Oui. Les familles francophones vivant en Belgique
                peuvent nous contacter pour demander des informations
                sur les animaux présentés et les possibilités
                d'adoption.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Comment vérifier la disponibilité d'un animal ?
              </h3>
              <p className="mt-2 leading-8 text-[#66594c]">
                Les disponibilités peuvent évoluer. Contactez-nous
                directement pour obtenir une confirmation concernant
                l'animal qui vous intéresse.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-[#302720] p-8 text-center text-white">
          <h2 className="font-serif text-2xl text-[#f4d9ae]">
            Vous souhaitez adopter en Belgique ?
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
            <a href="/adoption-france" className="underline hover:text-[#98744a]">
              Adoption en France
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
