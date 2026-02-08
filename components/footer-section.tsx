export function FooterSection() {
  return (
    <footer className="w-full py-6 bg-black border-t border-yellow-600/30 mt-10">
      <div className="container px-4 md:px-6 flex flex-col items-center justify-center gap-4 mx-auto text-center">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-yellow-500">TORRA TORRA VEÍCULOS</h3>
          <p className="text-sm text-gray-400">
            A número 1 em vendas da região.
          </p>
        </div>
        <div className="flex gap-4 mt-2 justify-center">
          <p className="text-xs text-gray-500">© 2025 Torra Torra Veículos.</p>
        </div>
      </div>
    </footer>
  )
}
