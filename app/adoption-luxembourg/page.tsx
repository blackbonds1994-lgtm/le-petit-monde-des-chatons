
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chats et Chiens à Adopter au Luxembourg | Le Petit Monde des Chatons",
  description:
    "Découvrez nos chats, chatons, chiens et chiots à adopter au Luxembourg. Consultez les profils de nos animaux et contactez notre équipe pour connaître les disponibilités et les conditions d'adoption.",
  alternates: {
    canonical: "/adoption-luxembourg",
  },
  openGraph: {
    title: "Chats et Chiens à Adopter au Luxembourg",
    description:
      "Découvrez nos chats, chatons, chiens et chiots proposés à l'adoption pour les familles résidant au Luxembourg.",
    url: "https://lepetitmondedeschatschiens.com/adoption-luxembourg",
    type: "website",
  },
};

export default function AdoptionLuxembourgPage() {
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
          Adoption au Luxembourg
        </p>

        <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
          Chats, chatons, chiens et chiots à adopter au Luxembourg
        </h1>

        <p className="mt-6 text-lg leading-8 text-[#66594c]">
          Vous habitez au Luxembourg et souhaitez accueillir un nouvel
          animal dans votre famille ? Le Petit Monde des Chatons vous
          propose de découvrir ses chats, chatons, chiens et chiots
          proposés à l'adoption. Parcourez les profils de nos animaux
          pour en apprendre davantage sur leurs caractéristiques et
          découvrir ceux qui pourraient correspondre à votre foyer.
        </p>

        <div className="my-10 rounded-2xl bg-white p-7 shadow-sm">
          <h2 className="font-serif text-2xl">
            Découvrez nos chats et chiens à adopter
          </h2>
          <p className="mt-4 leading-8 text-[#66594c]">
            Chaque animal possède sa propre personnalité, ses habitudes
            et ses besoins. Qu'il s'agisse d'un chat, d'un chaton,
            d'un chien ou d'un chiot, le choix d'un compagnon doit
            tenir compte de votre mode de vie, de votre environnement
            et du temps que vous pourrez lui consacrer.
          </p>
          <p className="mt-4 leading-8 text-[#66594c]">
            Consultez les photos et les présentations de nos animaux
            pour découvrir les compagnons proposés à l'adoption.
            Les informations concernant leur disponibilité peuvent
            être confirmées directement auprès de notre équipe.
          </p>
          <a
            href="/#animaux"
            className="mt-6 inline-flex rounded-full bg-[#302720] px-7 py-3 font-semibold text-white transition hover:bg-[#594638]"
          >
            Voir les animaux disponibles
          </a>
        </div>

        <h2 className="font-serif text-2xl">
          Comment adopter un animal depuis le Luxembourg ?
        </h2>
        <p className="mt-4 leading-8 text-[#66594c]">
          Si vous résidez au Luxembourg et souhaitez adopter un animal,
          nous vous invitons à nous contacter pour obtenir des
          renseignements sur les chats, chatons, chiens et chiots
          présentés sur notre site. Notre équipe pourra vous informer
          sur leur situation, leurs besoins et les conditions
          d'adoption applicables à votre situation.
        </p>
        <p className="mt-4 leading-8 text-[#66594c]">
          Les démarches administratives, les documents nécessaires
          et les éventuelles modalités de transport doivent être
          vérifiés avec notre équipe avant toute décision. Chaque
          projet d'adoption mérite un échange afin de préparer
          l'accueil de l'animal dans les meilleures conditions.
        </p>

        <h2 className="mt-10 font-serif text-2xl">
          Préparez l'arrivée de votre nouvel animal
        </h2>
        <p className="mt-4 leading-8 text-[#66594c]">
          Accueillir un chat ou un chien demande une préparation
          sérieuse. Avant son arrivée, pensez à aménager un espace
          adapté, à prévoir les accessoires essentiels et à organiser
          votre quotidien pour répondre à ses besoins.
        </p>
        <p className="mt-4 leading-8 text-[#66594c]">
          Une adoption responsable repose sur un engagement durable,
          de la patience et de l'attention. Il est important de choisir
          un compagnon dont les besoins et le tempérament correspondent
          à votre environnement familial.
        </p>

        <h2 className="mt-10 font-serif text-2xl">
          Questions fréquentes sur l'adoption au Luxembourg
        </h2>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-semibold">
              Où trouver des chats et chatons à adopter au Luxembourg ?
            </h3>
            <p className="mt-2 leading-8 text-[#66594c]">
              Vous pouvez consulter les profils et les photos des chats
              et chatons présentés sur notre site. Contactez notre équipe
              pour vérifier les disponibilités et obtenir davantage
              d'informations.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Peut-on se renseigner sur l'adoption d'un chien ou d'un chiot ?
            </h3>
            <p className="mt-2 leading-8 text-[#66594c]">
              Oui. Les familles intéressées par un chien ou un chiot
              peuvent consulter les présentations disponibles et
              contacter notre équipe pour connaître les possibilités
              d'adoption.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Les familles résidant au Luxembourg peuvent-elles vous contacter ?
            </h3>
            <p className="mt-2 leading-8 text-[#66594c]">
              Oui. Les personnes résidant au Luxembourg peuvent nous
              contacter afin de discuter de leur projet d'adoption
              et de vérifier les conditions applicables à leur situation.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Quelles sont les conditions d'adoption au Luxembourg ?
            </h3>
            <p className="mt-2 leading-8 text-[#66594c]">
              Les conditions et les éventuelles démarches dépendent
              de la situation de chaque adoption. Contactez notre
              équipe pour obtenir des informations précises avant
              de vous engager.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Comment savoir si un animal est toujours disponible ?
            </h3>
            <p className="mt-2 leading-8 text-[#66594c]">
              Les disponibilités peuvent évoluer. Nous vous conseillons
              de nous contacter directement pour obtenir une
              confirmation concernant l'animal qui vous intéresse.
            </p>
          </div>
        </div>

        <h2 className="mt-12 font-serif text-2xl">
          Découvrez également nos pages d'adoption en Europe
        </h2>
        <p className="mt-4 leading-8 text-[#66594c]">
          Le Petit Monde des Chatons présente également des informations
          destinées aux familles francophones d'autres pays européens.
          Découvrez nos pages consacrées à l'adoption en France,
          en Belgique et en Suisse romande.
        </p>

        <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-[#66594c]">
          <li>
            <a href="/adoption-france" className="underline hover:text-[#302720]">
              Adoption de chats et de chiens en France
            </a>
          </li>
          <li>
            <a href="/adoption-belgique" className="underline hover:text-[#302720]">
              Adoption de chats et de chiens en Belgique
            </a>
          </li>
          <li>
            <a href="/adoption-suisse" className="underline hover:text-[#302720]">
              Adoption de chats et de chiens en Suisse romande
            </a>
          </li>
        </ul>

        <div className="mt-12 rounded-2xl bg-[#302720] p-8 text-center text-white">
          <h2 className="font-serif text-2xl text-[#f4d9ae]">
            Vous avez un projet d'adoption au Luxembourg ?
          </h2>
          <p className="mt-4 leading-7 text-white/85">
            Contactez notre équipe pour obtenir davantage
            d'informations sur nos animaux, leurs disponibilités
            et les démarches à suivre.
          </p>
          <a
            href="/#contact"
            className="mt-6 inline-flex rounded-full bg-[#f2d09e] px-8 py-3 font-bold text-[#302720] transition hover:bg-[#ffe6bd]"
          >
            Nous contacter
          </a>
        </div>

        <p className="mt-12 text-center text-sm text-[#806f5d]">
          <a href="/" className="underline hover:text-[#302720]">
            Retour à la page d'accueil
          </a>
        </p>
      </section>
    </main>
  );
}
