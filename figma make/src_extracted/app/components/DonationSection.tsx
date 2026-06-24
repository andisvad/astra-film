export function DonationSection() {
  return (
    <div className="bg-[#C9302C] text-white p-8 lg:p-10">
      <h3 className="text-2xl font-bold mb-4">Fă o donație</h3>
      <p className="mb-6">
        Hai-gești. Mare impact. Că într-un documentar bun.
      </p>
      <p className="text-sm mb-6 opacity-90">
        Prin trimiterea formularului, ești de acord cu Politica de confidențialitate. Toate donațiile sunt deductibile fiscal.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <button className="bg-white text-[#C9302C] px-6 py-3 hover:bg-gray-100 transition-colors font-semibold">
          Donează
        </button>
        <button className="border-2 border-white text-white px-6 py-3 hover:bg-white hover:text-[#C9302C] transition-colors font-semibold">
          Contactează-ne
        </button>
      </div>
    </div>
  );
}
