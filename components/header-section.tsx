import Image from "next/image"

export function HeaderSection() {
  return (
    <header className="relative z-10 flex flex-col items-center justify-center pt-8 pb-4 px-4">
      {/* Logo */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 mb-4">
        <Image
          src="/images/logo-torra.jpeg"
          alt="Torra Torra Veículos Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
      
      {/* Tagline */}
      <h1 className="text-2xl md:text-4xl font-bold text-center tracking-wider uppercase font-[family-name:var(--font-oswald)]">
        <span className="bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent drop-shadow-lg">
          A Número 1 em Vendas da Região
        </span>
      </h1>
    </header>
  )
}
