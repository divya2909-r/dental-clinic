import Image from "next/image";
import Link from "next/link";
import type { TreatmentCardData } from "@/lib/types";
import { urlFor } from "@/sanity/image";

export interface TreatmentCardProps {
  item: TreatmentCardData;
}

export default function TreatmentCard({ item }: TreatmentCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <Link href={`/treatments/${item.slug}`} className="block">
        <Image
          src={urlFor(item.image).width(800).height(600).url()}
          alt={item.image.alt}
          width={800}
          height={600}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="space-y-2 p-5">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-sm text-slate-600">
            {item.durationMinutes} minutes · {item.dentist}
          </p>
          <p className="font-medium">
            From ₹{item.priceFromInr.toLocaleString("en-IN")}
          </p>
        </div>
      </Link>
    </article>
  );
}
