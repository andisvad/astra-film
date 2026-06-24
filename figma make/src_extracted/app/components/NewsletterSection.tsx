export function NewsletterSection() {
  return (
    <div className="bg-white flex flex-col gap-[41px] px-16 pb-20 w-full">
      <div className="flex flex-col gap-6 items-center w-full">
        {/* Newsletter */}
        <div className="flex h-[110px] items-start justify-between w-[688px]">
          <div className="flex flex-col gap-[10px] h-[104px] items-start text-[#231f20] w-[686px]">
            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] h-[46px] leading-[1.2] text-[40px] w-[508px]">
              Abonează-te la newsletter
            </p>
            <p className="font-['Barlow:Regular',sans-serif] h-[26px] leading-[1.5] text-[18px] w-[465px]">
              Anunțuri de program, invitați, premiere, tot ce contează — direct în inbox.
            </p>
          </div>
        </div>

        {/* Email Input and Button */}
        <div className="flex gap-4 items-center w-[688px]">
          <div className="bg-white flex-1 h-[60px] border border-[#231f20]">
            <div className="flex items-center px-5 py-3 h-full">
              <input
                type="email"
                placeholder="Introdu adresa de email"
                className="flex-1 font-['Barlow:Regular',sans-serif] leading-[1.5] text-[16px] text-[#231f20] placeholder:text-[rgba(0,0,0,0.6)] outline-none bg-transparent"
              />
              <div className="h-4 w-[17px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
                  <path d="M8.5 0L0 8.5L8.5 17L17 8.5L8.5 0Z" fill="#231F20" />
                </svg>
              </div>
            </div>
          </div>
          
          <button className="bg-[#d22729] flex items-center justify-center px-5 py-3 h-[60px] hover:bg-[#b82326] transition-colors">
            <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[16px] text-white whitespace-nowrap">
              Abonează-te
            </p>
          </button>
        </div>

        {/* Privacy Policy Text */}
        <div className="flex flex-col font-['Barlow:Regular',sans-serif] h-[67px] items-start justify-center leading-[1.5] text-[#231f20] text-[12px] w-[149px]">
          <p className="min-w-full w-min">
            Prin înscrierea la newsletter, ești de acord cu{' '}
          </p>
          <p className="underline whitespace-nowrap">
            Politica de Confidențialitate
          </p>
        </div>
      </div>
    </div>
  );
}
