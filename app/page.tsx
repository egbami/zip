import { EventBanner } from "@/components/event-banner"
import { StandCard } from "@/components/stand-card"
import { DUMMY_STANDS } from "@/lib/data"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header - Kept from previous version, as it's generic */}
      <header className="relative z-10 flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-8">
          <Image src="/logo.png" alt="Sate Khas Senayan Logo" width={150} height={40} className="h-10 object-contain" />
          <nav className="hidden md:flex space-x-6 text-sm">
            <Link href="#" className="hover:text-gray-300">
              Home
            </Link>
            <Link href="#" className="hover:text-gray-300">
              About us
            </Link>
            <Link href="#" className="hover:text-gray-300">
              Foods
            </Link>
            <Link href="#" className="hover:text-gray-300">
              News
            </Link>
            <Link href="#" className="hover:text-gray-300">
              Location
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="flex items-center gap-1 text-sm hover:bg-transparent">
            EN <ChevronDown className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            className="rounded-full border-white text-white hover:bg-white hover:text-black bg-transparent"
          >
            CONTACT US
          </Button>
        </div>
      </header>

      <main>
        {/* Event Banner */}
        <EventBanner />

        {/* Approved Stands Grid */}
        <section className="py-12 px-8 max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-10 font-serif">Stands Approuvés</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {DUMMY_STANDS.map((stand) => (
              <StandCard key={stand.id} id={stand.id} name={stand.name} imageUrl={stand.imageUrl} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
