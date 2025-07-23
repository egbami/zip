import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface StandCardProps {
  id: string
  name: string
  imageUrl: string
}

export function StandCard({ id, name, imageUrl }: StandCardProps) {
  return (
    <Card className="bg-white text-black rounded-lg shadow-lg overflow-hidden flex flex-col">
      <CardHeader className="p-0">
        <div className="relative w-full h-48">
          <Image src={imageUrl || "/placeholder.svg"} alt={name} fill className="object-cover" />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-xl font-semibold mb-2">{name}</CardTitle>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link href={`/stands/${id}`} className="w-full">
          <Button className="w-full bg-[#E67E22] hover:bg-[#D35400] text-white">Voir les produits</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
