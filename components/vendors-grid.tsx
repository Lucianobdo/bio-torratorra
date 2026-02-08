"use client"

import { User } from "lucide-react"
import Image from "next/image"

interface Vendor {
  name: string
  whatsappLink: string
  image: string | null
}

const vendors: Vendor[] = [
  { 
    name: "VENDEDOR JOEBE", 
    whatsappLink: "https://wa.me/message/WFLQVB4WYQE3M1",
    image: "/images/vendors/joebe.jpeg"
  },
  { 
    name: "VENDEDOR CLEITON", 
    whatsappLink: "https://wa.me/message/FKIJXJ5DUJGGK1",
    image: "/images/vendors/cleiton.jpeg"
  },
  { 
    name: "VENDEDOR EDMAR", 
    whatsappLink: "https://wa.me/message/5LLXBBOU7DK3A1",
    image: "/images/vendors/edmar.jpeg"
  },
//  { 
 //   name: "VENDEDOR JOÃO ANTONIO", 
 //   whatsappLink: "https://wa.me/message/KVXNO2LXG53BN1",
 //   image: "/images/vendors/joao.jpeg"
 // },
  { 
    name: "VENDEDOR CARLOS", 
    whatsappLink: "https://wa.me/556198536937",
    image: null // Golden silhouette placeholder
  },
]

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export function VendorsGrid() {
  return (
    <section className="relative z-10 px-4 py-16">
      {/* Vignette / Floor shadow effect */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />
      
      {/* Ambient glow behind cards */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[80%] h-[60%] bg-gradient-radial from-gold/10 via-gold/5 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Section Title with gradient */}
        <h2 className="text-center text-sm uppercase tracking-[0.3em] mb-12 font-semibold">
          <span className="bg-gradient-to-r from-gold-dark via-gold to-white bg-clip-text text-transparent">
            Fale com um Vendedor
          </span>
        </h2>

        {/* Vendors Grid - Flex wrap for 5 cards centered */}
        <div className="flex flex-wrap justify-center gap-5 md:gap-6">
          {vendors.map((vendor) => (
            <div
              key={vendor.name}
              className="group relative w-[calc(50%-10px)] sm:w-[calc(33.333%-14px)] lg:w-[calc(20%-16px)] max-w-[220px]"
            >
              {/* Gradient border wrapper */}
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-gold via-gold-dark/50 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500 blur-[0.5px]" />
              
              {/* Golden glow shadow */}
              <div className="absolute -inset-2 rounded-2xl bg-gold/20 blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
              
              {/* Card content */}
              <div className="relative bg-black/30 backdrop-blur-xl rounded-2xl p-6 flex flex-col items-center gap-5 transition-all duration-500 group-hover:scale-[1.03] group-hover:bg-black/40">
                {/* Inner highlight */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
                
                {/* Vendor Avatar */}
                <div className="relative">
                  {/* Outer glow */}
                  <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-gold to-gold-dark opacity-40 blur-lg group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Gradient gold border ring */}
                  <div className="relative p-[3px] rounded-full bg-gradient-to-br from-gold via-gold-dark to-gold shadow-[0_0_20px_rgba(255,215,0,0.4)]">
                    {vendor.image ? (
                      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden">
                        <Image
                          src={vendor.image || "/placeholder.svg"}
                          alt={vendor.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 80px, 96px"
                        />
                      </div>
                    ) : (
                      /* Golden silhouette placeholder for Carlos */
                      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-gold via-gold-dark to-gold flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),inset_0_-2px_4px_rgba(0,0,0,0.3)]">
                        <User className="w-10 h-10 md:w-12 md:h-12 text-black/80" strokeWidth={1.5} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Name with metallic gradient text */}
                <h3 className="relative text-center text-sm md:text-base font-bold font-[family-name:var(--font-oswald)] tracking-wider">
                  <span className="bg-gradient-to-r from-gold via-white to-gold bg-clip-text text-transparent bg-[length:200%_100%] animate-shimmer">
                    {vendor.name}
                  </span>
                </h3>

                {/* Glossy WhatsApp Button */}
                <a
                  href={vendor.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative w-full overflow-hidden flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 active:scale-95 group/btn"
                >
                  {/* Button gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-700" />
                  
                  {/* Glossy shine overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-black/20" />
                  
                  {/* Inner highlight line */}
                  <div className="absolute inset-x-2 top-1 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent rounded-full" />
                  
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-emerald-400/50 to-transparent" />
                  
                  {/* Shadow */}
                  <div className="absolute -inset-1 bg-emerald-500/50 blur-lg opacity-0 group-hover/btn:opacity-70 transition-opacity duration-300 -z-10" />
                  
                  <WhatsAppIcon className="relative w-5 h-5 text-white drop-shadow-sm" />
                  <span className="relative text-sm text-white font-bold drop-shadow-sm">WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
