import Image from "next/image"
import Link from "next/link"
import { DUMMY_STANDS } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

interface StandDetailPageProps {
  params: {
    slug: string
  }
}

export default function StandDetailPage({ params }: StandDetailPageProps) {
  const stand = DUMMY_STANDS.find((s) => s.id === params.slug)

  if (!stand) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
        <h1 className="text-4xl font-bold mb-4">Stand non trouvé</h1>
        <p className="text-lg mb-8">Désolé, le stand que vous recherchez n'existe pas.</p>
        <Link href="/" passHref>
          <Button className="bg-[#E67E22] hover:bg-[#D35400] text-white">Retour à l'accueil</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header - Simple back button for stand page */}
      <header className="relative z-10 flex items-center justify-between px-8 py-4">
        <Link href="/" passHref>
          <Button variant="ghost" className="text-white hover:bg-transparent flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" /> Retour aux stands
          </Button>
        </Link>
        <Image src="/logo.png" alt="Sate Khas Senayan Logo" width={150} height={40} className="h-10 object-contain" />
        <div className="w-24" /> {/* Placeholder for alignment */}
      </header>

      <main className="py-12 px-8 max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-10 font-serif">{stand.name}</h1>

        {/* Entrepreneur Info */}
        <section className="mb-12 bg-white text-black p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-semibold mb-4">À propos de l'entrepreneur</h2>
          <p className="text-lg">{stand.entrepreneurInfo}</p>
        </section>

        {/* Products List */}
        <section>
          <h2 className="text-3xl font-semibold text-center mb-8 font-serif">Nos Produits</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {stand.products.map((product) => (
              <Card key={product.id} className="bg-white text-black rounded-lg shadow-lg overflow-hidden flex flex-col">
                <CardHeader className="p-0">
                  <div className="relative w-full h-48">
                    <Image
                      src={product.imageUrl || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow">
                  <CardTitle className="text-xl font-semibold mb-2">{product.name}</CardTitle>
                  <p className="text-gray-700 text-sm mb-3 line-clamp-3">{product.description}</p>
                  <p className="text-lg font-bold text-[#E67E22]">{product.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
