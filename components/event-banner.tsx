import Image from "next/image"

export function EventBanner() {
  return (
    <section className="relative w-full h-[400px] flex items-center justify-center text-center text-white overflow-hidden">
      <Image
        src="/event-banner-bg.png"
        alt="Abstract dark background for event banner"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 p-4 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 font-serif">Le Grand Marché des Créateurs</h1>
        <p className="text-lg md:text-xl">
          Découvrez des talents uniques et des produits artisanaux exceptionnels lors de notre événement annuel.
        </p>
      </div>
    </section>
  )
}
