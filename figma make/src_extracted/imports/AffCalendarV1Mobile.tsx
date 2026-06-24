import svgPaths from "./svg-0afix3tp0h";
import imgPlaceholderImage from "figma:asset/5a4d6b9761a7436a8d25d925dbc2b3c83d966b3a.png";
import imgPlaceholderImage1 from "figma:asset/d37f280379d096f032d00c57faa601068adab5f4.png";
import imgPlaceholderImage2 from "figma:asset/a801f476ce5deed66e2e152b34bc2e924b281894.png";
import img20241022PatimiSiSfintiAstraFilmCinemaRaresHelici21 from "figma:asset/0f3fdc51982257ba1a20936db9224066ad9b278c.png";
import imgLayout39 from "figma:asset/69b494f66b0f9cc6172c0c7f1bfbf64a842931a0.png";

function Content() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[167px]" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[48px] text-black w-full">Program</p>
    </div>
  );
}

function IconGridAlt() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Icon / grid-alt">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Icon / grid-alt">
          <rect fill="#D22727" height="30" width="30" />
          <path d={svgPaths.p4332700} fill="var(--fill-0, white)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function IconGridAlt1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon / grid-alt">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon / grid-alt">
          <path d={svgPaths.p18fe8e80} fill="var(--fill-0, black)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function Frame19({ onViewChange }: { onViewChange?: (view: 'list' | 'calendar') => void }) {
  return (
    <div className="content-stretch flex gap-[24px] items-center pl-[20px] pt-[20px] relative shrink-0">
      <button onClick={() => onViewChange?.('list')} className="cursor-pointer" aria-label="List view">
        <IconGridAlt />
      </button>
      <button onClick={() => onViewChange?.('calendar')} className="cursor-pointer" aria-label="Calendar view">
        <IconGridAlt1 />
      </button>
    </div>
  );
}

function SectionTitle({ onViewChange }: { onViewChange?: (view: 'list' | 'calendar') => void }) {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Section Title">
      <Content />
      <Frame19 onViewChange={onViewChange} />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center overflow-clip relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[14px] whitespace-nowrap">Secțiuni tematice</p>
    </div>
  );
}

function Cancel() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#ff9891] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">DocTalks</p>
      <Cancel />
    </div>
  );
}

function Cancel1() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#6d59ef] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Portret de autor</p>
      <Cancel1 />
    </div>
  );
}

function Cancel2() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Sect tematica 2</p>
      <Cancel2 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex gap-[14px] items-start relative shrink-0">
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function Cancel3() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Sect tematica 3</p>
      <Cancel3 />
    </div>
  );
}

function Cancel4() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Sect tematica 4</p>
      <Cancel4 />
    </div>
  );
}

function Cancel5() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Sect tematica 5</p>
      <Cancel5 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex gap-[14px] items-start relative shrink-0">
      <Button4 />
      <Button5 />
      <Button6 />
    </div>
  );
}

function Cancel6() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Sect tematica 6</p>
      <Cancel6 />
    </div>
  );
}

function Cancel7() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Sect tematica 7</p>
      <Cancel7 />
    </div>
  );
}

function Cancel8() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Sect tematica 8</p>
      <Cancel8 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex gap-[14px] items-start relative shrink-0">
      <Button7 />
      <Button8 />
      <Button9 />
    </div>
  );
}

function Cancel9() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Sect tematica 9</p>
      <Cancel9 />
    </div>
  );
}

function Cancel10() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button11() {
  return (
    <div className="bg-[#5452f6] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Concerte</p>
      <Cancel10 />
    </div>
  );
}

function Cancel11() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button12() {
  return (
    <div className="bg-[#24b59d] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Expoziții</p>
      <Cancel11 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex gap-[14px] items-start relative shrink-0">
      <Button10 />
      <Button11 />
      <Button12 />
    </div>
  );
}

function SectTematice() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start justify-center relative shrink-0" data-name="Sect tematice">
      <Button />
      <Frame16 />
      <Frame17 />
      <Frame18 />
      <Frame20 />
    </div>
  );
}

function Button13() {
  return (
    <div className="content-stretch flex gap-[8px] h-[28px] items-center justify-center overflow-clip relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[14px] whitespace-nowrap">Secțiuni competiționale</p>
    </div>
  );
}

function Cancel12() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g clipPath="url(#clip0_8_14638)" id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_8_14638">
            <rect fill="white" height="14.1421" width="14.1421" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="bg-[#d22729] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">Competiția România</p>
      <Cancel12 />
    </div>
  );
}

function Button15() {
  return (
    <div className="h-[28px] relative shrink-0" data-name="Button">
      <div className="content-stretch flex gap-[4px] h-full items-center justify-center overflow-clip px-[8px] py-[12px] relative rounded-[inherit]">
        <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[10px] whitespace-nowrap">Competiția Central și Est-Europeană</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#1e90ff] border-[1.5px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex gap-[14px] items-center relative shrink-0 w-full">
      <Button14 />
      <Button15 />
    </div>
  );
}

function Button16() {
  return (
    <div className="h-[28px] relative shrink-0" data-name="Button">
      <div className="content-stretch flex gap-[4px] h-full items-center justify-center overflow-clip px-[8px] py-[12px] relative rounded-[inherit]">
        <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[10px] whitespace-nowrap">Voci emergergente</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#ff9819] border-[1.5px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Cancel13() {
  return (
    <div className="relative shrink-0 size-[14.142px]" data-name="cancel">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1421 14.1421">
        <g clipPath="url(#clip0_8_14638)" id="cancel">
          <path d={svgPaths.p14f68ad0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_8_14638">
            <rect fill="white" height="14.1421" width="14.1421" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button17() {
  return (
    <div className="bg-[#a31a1c] content-stretch flex gap-[4px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[12px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">DocSchool</p>
      <Cancel13 />
    </div>
  );
}

function Button18() {
  return (
    <div className="h-[28px] relative shrink-0" data-name="Button">
      <div className="content-stretch flex gap-[4px] h-full items-center justify-center overflow-clip px-[8px] py-[12px] relative rounded-[inherit]">
        <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[10px] whitespace-nowrap">DocShort</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#565252] border-[1.5px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[14px] items-center relative shrink-0">
      <Button16 />
      <Button17 />
      <Button18 />
    </div>
  );
}

function SectComp() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start justify-center relative shrink-0" data-name="Sect comp">
      <Button13 />
      <Frame14 />
      <Frame15 />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start justify-center relative shrink-0 w-full" data-name="Row">
      <SectTematice />
      <SectComp />
    </div>
  );
}

function Sectiune() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[339.426px]" data-name="Sectiune">
      <Row />
    </div>
  );
}

function Filtre() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Filtre">
      <Sectiune />
    </div>
  );
}

function Button19() {
  return (
    <div className="content-stretch flex items-center justify-center pr-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`OCT `}</p>
    </div>
  );
}

function Button20() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">{`19 `}</p>
    </div>
  );
}

function Button21() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`20 `}</p>
    </div>
  );
}

function Button22() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`21 `}</p>
    </div>
  );
}

function Button23() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`22 `}</p>
    </div>
  );
}

function Button24() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`23 `}</p>
    </div>
  );
}

function Button25() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`24 `}</p>
    </div>
  );
}

function Button26() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`25 `}</p>
    </div>
  );
}

function Button27() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`26 `}</p>
    </div>
  );
}

function Data() {
  return (
    <div className="content-stretch flex gap-px items-center relative shrink-0 w-full" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#231f20] border-b-[1.5px] border-solid inset-0 pointer-events-none" />
      <Button19 />
      <Button20 />
      <Button21 />
      <Button22 />
      <Button23 />
      <Button24 />
      <Button25 />
      <Button26 />
      <Button27 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">11:00 - 12:30</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra Film Cinema</p>
    </div>
  );
}

function Layer() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer />
    </div>
  );
}

function Button28() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame22 />
      <Button28 />
    </div>
  );
}

function Button29() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Fragmente pe gheață</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button29 />
    </div>
  );
}

function EventDetails1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title />
    </div>
  );
}

function EventDetails() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails1 />
    </div>
  );
}

function Card() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame21 />
      <EventDetails />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">13:00 - 14:40</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra FIlm Cinema</p>
    </div>
  );
}

function Layer1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer1 />
    </div>
  );
}

function Button30() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt1 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame24 />
      <Button30 />
    </div>
  );
}

function Button31() {
  return (
    <div className="bg-[#d22729] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Competiția România</p>
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">24 de ore</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button31 />
    </div>
  );
}

function EventDetails3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title1 />
    </div>
  );
}

function EventDetails2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails3 />
    </div>
  );
}

function Card1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame23 />
      <EventDetails2 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">15:00 - 16:30</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra Film Cinema</p>
    </div>
  );
}

function Layer2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer2 />
    </div>
  );
}

function Button32() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt2 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame26 />
      <Button32 />
    </div>
  );
}

function Button33() {
  return (
    <div className="bg-[#24b59d] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Expoziții</p>
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Filmul în imagini</p>
      <Button33 />
    </div>
  );
}

function EventDetails5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title2 />
    </div>
  );
}

function EventDetails4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails5 />
    </div>
  );
}

function Card2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame25 />
      <EventDetails4 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">16:00 - 17:29</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer3 />
    </div>
  );
}

function Button34() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt3 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame28 />
      <Button34 />
    </div>
  );
}

function Button35() {
  return (
    <div className="bg-[#a31a1c] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">DocSchool</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col font-['Barlow:Regular',sans-serif] items-start leading-[1.5] not-italic relative shrink-0 text-[#231f20] w-full">
      <p className="min-w-full relative shrink-0 text-[14px] w-[min-content]">Pachet de filme</p>
      <p className="min-w-full relative shrink-0 text-[14px] w-[min-content]">{`Q&A 15 min`}</p>
      <div className="relative shrink-0 text-[11px] w-[267px]">
        <p className="mb-0">Prezintă: Teodora Minea</p>
        <p>Invitați: Luiza Pârvu</p>
      </div>
    </div>
  );
}

function Title3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">{`Albastru & Pensule și ambalaje & Cei de sus`}</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content]">86 min</p>
      <Button35 />
      <Frame9 />
    </div>
  );
}

function EventDetails7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title3 />
    </div>
  );
}

function EventDetails6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <EventDetails7 />
    </div>
  );
}

function Card3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame27 />
      <EventDetails6 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">17:30 - 18:54</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra Film Cinema</p>
    </div>
  );
}

function Layer4() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt4() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer4 />
    </div>
  );
}

function Button36() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt4 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame30 />
      <Button36 />
    </div>
  );
}

function Button37() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col font-['Barlow:Regular',sans-serif] items-start leading-[1.5] not-italic relative shrink-0 text-[#231f20] w-full">
      <p className="min-w-full relative shrink-0 text-[14px] w-[min-content]">{`Q&A 15 min`}</p>
      <div className="relative shrink-0 text-[11px] w-[267px]">
        <p className="mb-0">Prezintă: Teodora Minea</p>
        <p>Invitați: Luiza Pârvu</p>
      </div>
    </div>
  );
}

function Title4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Lecții de zbor</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button37 />
      <Frame10 />
    </div>
  );
}

function EventDetails9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title4 />
    </div>
  );
}

function EventDetails8() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails9 />
    </div>
  );
}

function Card4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame29 />
      <EventDetails8 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">17:30 - 18:54</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Promenada Mall - Cinegold 7</p>
    </div>
  );
}

function Layer5() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt5() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer5 />
    </div>
  );
}

function Button38() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt5 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame32 />
      <Button38 />
    </div>
  );
}

function Button39() {
  return (
    <div className="bg-[#1e90ff] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Competiția Central și Est-Euro...</p>
    </div>
  );
}

function Title5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Câinii latră, caravana trece</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button39 />
    </div>
  );
}

function EventDetails11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title5 />
    </div>
  );
}

function EventDetails10() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails11 />
    </div>
  );
}

function Card5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame31 />
      <EventDetails10 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">18:00 - 18:30</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra Dome</p>
    </div>
  );
}

function Layer6() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt6() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer6 />
    </div>
  );
}

function Button40() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt6 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame34 />
      <Button40 />
    </div>
  );
}

function Button41() {
  return (
    <div className="bg-[#d62af9] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Astra Dome</p>
    </div>
  );
}

function Title6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Eclipsa totală: în căutarea somnului pierdut</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button41 />
    </div>
  );
}

function EventDetails13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title6 />
    </div>
  );
}

function EventDetails12() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails13 />
    </div>
  );
}

function Card6() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame33 />
      <EventDetails12 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">18:00 - 19:38</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Promenada Mall - Cinegold 5</p>
    </div>
  );
}

function Layer7() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt7() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer7 />
    </div>
  );
}

function Button42() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt7 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame36 />
      <Button42 />
    </div>
  );
}

function Button43() {
  return (
    <div className="bg-[#d22729] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Competiția România</p>
    </div>
  );
}

function Title7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Între tăcere și păcat</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button43 />
    </div>
  );
}

function EventDetails15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title7 />
    </div>
  );
}

function EventDetails14() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails15 />
    </div>
  );
}

function Card7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame35 />
      <EventDetails14 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">18:00 - 19:30</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer8() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt8() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer8 />
    </div>
  );
}

function Button44() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt8 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame38 />
      <Button44 />
    </div>
  );
}

function Button45() {
  return (
    <div className="bg-[#1e90ff] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Competiția Central și Est-Euro...</p>
    </div>
  );
}

function Frame47() {
  return (
    <div className="bg-[#ff9891] content-stretch flex items-center px-[8px] py-[7px] relative shrink-0">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">DocTalk Estici în ...</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full">
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[14px] whitespace-nowrap">Parte din</p>
      <Frame47 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame46 />
    </div>
  );
}

function Title8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Tata</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button45 />
      <Frame11 />
    </div>
  );
}

function EventDetails17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title8 />
    </div>
  );
}

function EventDetails16() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails17 />
    </div>
  );
}

function Card8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame37 />
      <EventDetails16 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">19:00 - 19:26</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra Dome</p>
    </div>
  );
}

function Layer9() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt9() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer9 />
    </div>
  );
}

function Button46() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt9 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame40 />
      <Button46 />
    </div>
  );
}

function Button47() {
  return (
    <div className="bg-[#d62af9] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Astra Dome</p>
    </div>
  );
}

function Title9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Dumnezeu, știința și căutarea sensului vieții</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button47 />
    </div>
  );
}

function EventDetails19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title9 />
    </div>
  );
}

function EventDetails18() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails19 />
    </div>
  );
}

function Card9() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame39 />
      <EventDetails18 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">19:30 - 20:30</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer10() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt10() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer10 />
    </div>
  );
}

function Button48() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt10 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame42 />
      <Button48 />
    </div>
  );
}

function Button49() {
  return (
    <div className="bg-[#ff9891] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">DocTalks</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col font-['Barlow:Regular',sans-serif] items-start not-italic relative shrink-0 text-[#231f20] w-full">
      <p className="leading-[0] min-w-full relative shrink-0 text-[14px] w-[min-content]">
        <span className="leading-[1.5]">{`Discuție Panel bazată pe filmele `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">Tata</span>
        <span className="leading-[1.5]">{`, `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">Mirajul Occidentului</span>
        <span className="leading-[1.5]">{`, `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">24 de ore</span>
      </p>
      <div className="leading-[1.5] relative shrink-0 text-[11px] w-[267px]">
        <p className="mb-0">Moderator: Teodora Minea</p>
        <p>Invitați: Luiza Pârvu</p>
      </div>
    </div>
  );
}

function Title10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">DocTalk Estici în Vest</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content]">60 min</p>
      <Button49 />
      <Frame12 />
    </div>
  );
}

function EventDetails21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title10 />
    </div>
  );
}

function EventDetails20() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage2} />
      </div>
      <EventDetails21 />
    </div>
  );
}

function Card10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame41 />
      <EventDetails20 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">19:30 - 20:27</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra Film Cinema</p>
    </div>
  );
}

function Layer11() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt11() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer11 />
    </div>
  );
}

function Button50() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt11 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame44 />
      <Button50 />
    </div>
  );
}

function Button51() {
  return (
    <div className="bg-[#d22729] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Competiția România</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col font-['Barlow:Regular',sans-serif] items-start leading-[1.5] not-italic relative shrink-0 text-[#231f20] w-full">
      <p className="min-w-full relative shrink-0 text-[14px] w-[min-content]">Proiecție</p>
      <p className="min-w-full relative shrink-0 text-[14px] w-[min-content]">{`Q&A`}</p>
      <div className="relative shrink-0 text-[11px] w-[267px]">
        <p className="mb-0">Prezintă: Teodora Minea</p>
        <p>Invitați: Luiza Pârvu</p>
      </div>
    </div>
  );
}

function Title11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Henry Fonda președinte</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button51 />
      <Frame13 />
    </div>
  );
}

function EventDetails23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title11 />
    </div>
  );
}

function EventDetails22() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails23 />
    </div>
  );
}

function Card11() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame43 />
      <EventDetails22 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">19:30 - 20:54</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Promenada Mall - Cinegold 7</p>
    </div>
  );
}

function Layer12() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt12() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer12 />
    </div>
  );
}

function Button52() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt12 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame48 />
      <Button52 />
    </div>
  );
}

function Button53() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Title12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Shahid</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button53 />
    </div>
  );
}

function EventDetails25() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title12 />
    </div>
  );
}

function EventDetails24() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails25 />
    </div>
  );
}

function Card12() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame45 />
      <EventDetails24 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">20:00 - 20:27</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra Dome</p>
    </div>
  );
}

function Layer13() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt13() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer13 />
    </div>
  );
}

function Button54() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt13 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame50 />
      <Button54 />
    </div>
  );
}

function Button55() {
  return (
    <div className="bg-[#d62af9] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Astra Dome</p>
    </div>
  );
}

function Title13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Biosfera întunecată</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button55 />
    </div>
  );
}

function EventDetails27() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title13 />
    </div>
  );
}

function EventDetails26() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails27 />
    </div>
  );
}

function Card13() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame49 />
      <EventDetails26 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">20:30 - 21:54</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Promenada Mall - Cinegold 5</p>
    </div>
  );
}

function Layer14() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt14() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer14 />
    </div>
  );
}

function Button56() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt14 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame52 />
      <Button56 />
    </div>
  );
}

function Button57() {
  return (
    <div className="bg-[#5452f6] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Concerte</p>
    </div>
  );
}

function Title14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Tobe ezoterice</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content]">86 min</p>
      <Button57 />
    </div>
  );
}

function EventDetails29() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title14 />
    </div>
  );
}

function EventDetails28() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails29 />
    </div>
  );
}

function Card14() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame51 />
      <EventDetails28 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">21:00 - 22:27</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer15() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt15() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer15 />
    </div>
  );
}

function Button58() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt15 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame54 />
      <Button58 />
    </div>
  );
}

function Button59() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Title15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Savannah și muntele</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button59 />
    </div>
  );
}

function EventDetails31() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title15 />
    </div>
  );
}

function EventDetails30() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails31 />
    </div>
  );
}

function Card15() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame53 />
      <EventDetails30 />
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">21:00 - 21:27</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra Dome</p>
    </div>
  );
}

function Layer16() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt16() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer16 />
    </div>
  );
}

function Button60() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt16 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame56 />
      <Button60 />
    </div>
  );
}

function Button61() {
  return (
    <div className="bg-[#d62af9] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Astra Dome</p>
    </div>
  );
}

function Title16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Distopii locale într-o utopie globală</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button61 />
    </div>
  );
}

function EventDetails33() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title16 />
    </div>
  );
}

function EventDetails32() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails33 />
    </div>
  );
}

function Card16() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame55 />
      <EventDetails32 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">21:30 - 22:36</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Promenada Mall - Cinegold 7</p>
    </div>
  );
}

function Layer17() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt17() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer17 />
    </div>
  );
}

function Button62() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt17 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame58 />
      <Button62 />
    </div>
  );
}

function Button63() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Programe speciale</p>
    </div>
  );
}

function Title17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Excentric</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button63 />
    </div>
  );
}

function EventDetails35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title17 />
    </div>
  );
}

function EventDetails34() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails35 />
    </div>
  );
}

function Card17() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame57 />
      <EventDetails34 />
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic pb-px relative whitespace-nowrap">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] text-black">22:00 - 22:46</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[#231f20] text-[14px]">Astra Dome</p>
    </div>
  );
}

function Layer18() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt18() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer18 />
    </div>
  );
}

function Button64() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[44px]" data-name="Button">
      <IconPurchaseTagAlt18 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame60 />
      <Button64 />
    </div>
  );
}

function Button65() {
  return (
    <div className="bg-[#d62af9] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[7px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">Astra Dome</p>
    </div>
  );
}

function Title18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">Spațiu imposibil</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
      <Button65 />
    </div>
  );
}

function EventDetails37() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title18 />
    </div>
  );
}

function EventDetails36() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <EventDetails37 />
    </div>
  );
}

function Card18() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#231f20] border-solid border-t-[1.5px] inset-[-1.5px_0_0_0] pointer-events-none" />
      <Frame59 />
      <EventDetails36 />
    </div>
  );
}

function TabPane() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Tab Pane 1">
      <Card />
      <Card1 />
      <Card2 />
      <Card3 />
      <Card4 />
      <Card5 />
      <Card6 />
      <Card7 />
      <Card8 />
      <Card9 />
      <Card10 />
      <Card11 />
      <Card12 />
      <Card13 />
      <Card14 />
      <Card15 />
      <Card16 />
      <Card17 />
      <Card18 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Data />
      <TabPane />
    </div>
  );
}

function Event1({ onViewChange }: { onViewChange?: (view: 'list' | 'calendar') => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-center overflow-clip px-[20px] py-[32px] relative shrink-0 w-[375px]" data-name="Event / 31 /">
      <SectionTitle onViewChange={onViewChange} />
      <Filtre />
      <Frame />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex items-end justify-center relative shrink-0 w-full" data-name="Content">
      <p className="flex-[1_0_0] font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-h-px min-w-px not-italic relative text-[#231f20] text-[36px]">Ce nu trebuie să ratezi azi</p>
    </div>
  );
}

function SectionTitle1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section Title">
      <Content1 />
    </div>
  );
}

function Title19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Title">
      <SectionTitle1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.3] min-h-px min-w-px not-italic relative text-[#231f20]">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[18px] w-full">18:00</p>
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[12px] w-full">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer19() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt19() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer19 />
    </div>
  );
}

function Button66() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-end p-[8px] relative shrink-0" data-name="Button">
      <IconPurchaseTagAlt19 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col h-[54px] items-end justify-end relative shrink-0">
      <Button66 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full">
      <Frame3 />
      <Frame2 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[18px] w-full">Lecții de zbor</p>
      <Frame4 />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content">
      <Header />
    </div>
  );
}

function Product() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <Content3 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.3] min-h-px min-w-px not-italic relative text-[#231f20]">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[18px] w-full">18:00</p>
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[12px] w-full">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer20() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt20() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer20 />
    </div>
  );
}

function Button67() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-end p-[8px] relative shrink-0" data-name="Button">
      <IconPurchaseTagAlt20 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col h-[54px] items-end justify-end relative shrink-0">
      <Button67 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full">
      <Frame6 />
      <Frame7 />
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[18px] w-full">Lecții de zbor</p>
      <Frame5 />
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content">
      <Header1 />
    </div>
  );
}

function Product1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <Content4 />
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-name="Column">
      <Product />
      <Product1 />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Content">
      <Column />
    </div>
  );
}

function Event() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[30px] items-start overflow-clip pb-[20px] pt-[10px] px-[20px] relative shrink-0 w-[375px]" data-name="Event / 20 /">
      <Title19 />
      <Content2 />
    </div>
  );
}

function Layout2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center overflow-clip pb-[30px] pt-[24px] px-[20px] relative shrink-0 w-[375px]" data-name="Layout / 380 /">
      <Event />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0_43.53%_56.99%_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103.348 30.9698">
        <g id="Group">
          <path d={svgPaths.p3a68de00} fill="var(--fill-0, #FF9891)" id="Vector" />
          <path d={svgPaths.p2d7a8b80} fill="var(--fill-0, #FF9891)" id="Vector_2" />
          <path d={svgPaths.p3551e280} fill="var(--fill-0, #FF9891)" id="Vector_3" />
          <path d={svgPaths.p1cb4d100} fill="var(--fill-0, #FF9891)" id="Vector_4" />
          <path d={svgPaths.p24c59200} fill="var(--fill-0, #FF9891)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[0.48%_0_57.46%_62.39%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 68.8215 30.2843">
        <g id="Group">
          <path d={svgPaths.p1bd57750} fill="var(--fill-0, #FF9891)" id="Vector" />
          <path d={svgPaths.p35f9df00} fill="var(--fill-0, #FF9891)" id="Vector_2" />
          <path d={svgPaths.p3adcb080} fill="var(--fill-0, #FF9891)" id="Vector_3" />
          <path d={svgPaths.p2d1b0200} fill="var(--fill-0, #FF9891)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[0_0_56.99%_0]" data-name="Group">
      <Group1 />
      <Group2 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[56.98%_20.83%_0.01%_0.49%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 143.979 30.9698">
        <g id="Group">
          <path d={svgPaths.p115db400} fill="var(--fill-0, #FF9891)" id="Vector" />
          <path d={svgPaths.p2cd9680} fill="var(--fill-0, #FF9891)" id="Vector_2" />
          <path d={svgPaths.p3ebcd700} fill="var(--fill-0, #FF9891)" id="Vector_3" />
          <path d={svgPaths.p33b57f00} fill="var(--fill-0, #FF9891)" id="Vector_4" />
          <path d={svgPaths.p131b3080} fill="var(--fill-0, #FF9891)" id="Vector_5" />
          <path d={svgPaths.p145e7e80} fill="var(--fill-0, #FF9891)" id="Vector_6" />
          <path d={svgPaths.pbb23400} fill="var(--fill-0, #FF9891)" id="Vector_7" />
          <path d={svgPaths.p39f76100} fill="var(--fill-0, #FF9891)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function IsolationMode() {
  return (
    <div className="h-[72px] overflow-clip relative shrink-0 w-[183px]" data-name="Isolation_Mode">
      <Group />
      <Group3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start justify-center relative shrink-0 w-full">
      <div className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[30px] text-white w-[min-content]">
        <p className="mb-0 text-[#ff9891]">ONLINE</p>
        <p>26 OCT - 9 NOV 2025</p>
      </div>
      <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">
        <p className="mb-0">Ceea ce vezi, te privește.</p>
        <p>Acum și de acasă.</p>
      </div>
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, white)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-full" data-name="Content">
      <IsolationMode />
      <Frame1 />
    </div>
  );
}

function Content5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start p-[24px] relative w-full">
        <Content6 />
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="content-stretch flex flex-col h-[188px] items-center justify-end overflow-clip relative shrink-0 w-full" data-name="Image">
      <div className="h-[233px] relative shrink-0 w-[349px]" data-name="20241022_Patimi-si-Sfinti_Astra-Film-Cinema_RaresHelici-2 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img20241022PatimiSiSfintiAstraFilmCinemaRaresHelici21} />
      </div>
    </div>
  );
}

function Card19() {
  return (
    <div className="bg-[#231f20] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content5 />
      <Image />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start pb-[30px] pt-[24px] px-[20px] relative w-full">
        <Card19 />
      </div>
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[36px] w-full">Ia-ți abonament și descoperă Astra Film Festival</p>
      <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[14px] w-full">
        <p className="mb-0">Astra Film Festival înseamnă peste 100 de documentare din toată lumea, întâlniri cu regizori, discuții care continuă după proiecții.</p>
        <p>E locul unde vezi ce contează și înțelegi mai mult.</p>
      </div>
    </div>
  );
}

function SectionTitle2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[30px] relative shrink-0 w-full" data-name="Section Title">
      <Content8 />
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[#d22729] flex-[1_0_0] min-h-px min-w-px relative" data-name="Component 2">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] py-[20px] relative w-full">
          <div className="flex flex-col font-['Barlow_Semi_Condensed:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap">
            <p className="leading-[1.2]">Bilete și abonamente</p>
          </div>
          <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
              <path d={svgPaths.p3e0b6180} fill="var(--fill-0, white)" id="icon" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <Component />
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Content">
      <SectionTitle2 />
      <Frame8 />
    </div>
  );
}

function Layout() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip pb-[24px] pt-[36px] px-[20px] relative shrink-0 w-[375px]" data-name="Layout / 39 /">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-43.62%] max-w-none top-0 w-[154.32%]" src={imgLayout39} />
      </div>
      <Content7 />
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-[#231f20] w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[36px] w-full">Abonează-te la newsletter</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Anunțuri de program, invitați, premiere, tot ce contează — direct în inbox.</p>
    </div>
  );
}

function ButtonIconHelpCircle() {
  return (
    <div className="h-[16px] relative shrink-0 w-[24px]" data-name="Button/Icon/help-circle">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 16">
        <g id="Button/Icon/help-circle">
          <path d={svgPaths.p32241d80} fill="var(--fill-0, #231F20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function TextInput() {
  return (
    <div className="bg-white h-[48px] relative shrink-0 w-full" data-name="Text input">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
          <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[16px] text-[rgba(0,0,0,0.6)]">Introdu adresa de email</p>
          <ButtonIconHelpCircle />
        </div>
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Form">
      <TextInput />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#231f20] text-[12px] whitespace-pre-wrap">
        <span className="leading-[1.5]">{`Prin înscrierea la newsletter, ești de acord cu  `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">Politica de Confidențialitate</span>
      </p>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Actions">
      <Form />
      <Container2 />
    </div>
  );
}

function Newsletter() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Newsletter">
      <Content9 />
      <Actions />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-start relative shrink-0 w-full" data-name="Container">
      <Newsletter />
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#f4f2f2] relative shrink-0 w-full" data-name="Footer / 6 /">
      <div className="content-stretch flex flex-col items-start p-[30px] relative w-full">
        <Container1 />
      </div>
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[36px] w-full">Fă o donație</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Mic gest. Mare impact. Ca într-un documentar bun.</p>
    </div>
  );
}

function SectionTitle3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section Title">
      <Content11 />
    </div>
  );
}

function Button68() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-[-1.5px] pointer-events-none" />
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Donează</p>
    </div>
  );
}

function Button69() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white underline whitespace-nowrap">Contactează-ne</p>
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Actions">
      <Button68 />
      <Button69 />
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Content">
      <SectionTitle3 />
      <Actions1 />
    </div>
  );
}

function Layout1() {
  return (
    <div className="bg-[#d22727] relative shrink-0 w-full" data-name="Layout / 39 /">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[30px] relative w-full">
          <Content10 />
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[0_43.52%_0_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 99.9662 30">
        <g id="Group">
          <path d={svgPaths.p233eb600} fill="var(--fill-0, #D22729)" id="Vector" />
          <path d={svgPaths.p3b790180} fill="var(--fill-0, #D22729)" id="Vector_2" />
          <path d={svgPaths.p28382880} fill="var(--fill-0, #D22729)" id="Vector_3" />
          <path d={svgPaths.p2e117f80} fill="var(--fill-0, #D22729)" id="Vector_4" />
          <path d={svgPaths.p2b95a400} fill="var(--fill-0, #D22729)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[1.12%_0_1.11%_62.38%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.5807 29.3336">
        <g id="Group">
          <path d={svgPaths.p38737f80} fill="var(--fill-0, #D22729)" id="Vector" />
          <path d={svgPaths.p31261980} fill="var(--fill-0, #D22729)" id="Vector_2" />
          <path d={svgPaths.p1626df80} fill="var(--fill-0, #D22729)" id="Vector_3" />
          <path d={svgPaths.p5310d00} fill="var(--fill-0, #D22729)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function IsolationMode1() {
  return (
    <div className="h-[30px] overflow-clip relative shrink-0 w-[177px]" data-name="Isolation_Mode">
      <Group4 />
      <Group5 />
    </div>
  );
}

function Content14() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 text-[14px] w-full" data-name="Content">
      <p className="font-['Barlow:SemiBold',sans-serif] relative shrink-0 text-[#231f20] w-full">Adresă:</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-black w-full">11 Piața Mică, Sibiu, Romania</p>
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Content14 />
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Social Links">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon / Facebook">
        <div className="absolute inset-[9.34%_8.33%_7.32%_8.33%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p2c56c980} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon / Instagram">
        <div className="absolute inset-[13.51%_12.5%_11.49%_12.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
            <path clipRule="evenodd" d={svgPaths.p9b0b480} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-name="Icon / TikTok">
        <div className="relative shrink-0 size-[18px]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
            <path clipRule="evenodd" d={svgPaths.p7a740c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon / Youtube">
        <div className="absolute inset-[20.83%_8.33%_20.78%_8.27%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0141 14.012">
            <path d={svgPaths.p1fcc3d80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-name="Column">
      <IsolationMode1 />
      <Content13 />
      <SocialLinks />
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Echipa festivalului</p>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Povestea noastră</p>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Juriul ediției</p>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Parteneri</p>
    </div>
  );
}

function LinkList() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link List">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Arhivă</p>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Galerie media</p>
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Știri</p>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Voluntari</p>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Acreditări presă</p>
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Întrebări frecvente</p>
    </div>
  );
}

function Link10() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Contact</p>
    </div>
  );
}

function LinkList1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link List">
      <Link4 />
      <Link5 />
      <Link6 />
      <Link7 />
      <Link8 />
      <Link9 />
      <Link10 />
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start overflow-clip relative shrink-0 w-full" data-name="Column">
      <LinkList />
      <LinkList1 />
    </div>
  );
}

function Content12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[48px] items-start px-[20px] py-[34px] relative w-full">
        <Column1 />
        <Column2 />
      </div>
    </div>
  );
}

function FooterLinks() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 underline" data-name="Footer Links">
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        Politica de confidențialitate
      </p>
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        Termeni și condiții
      </p>
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        Setări cookies
      </p>
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex flex-col font-['Roboto:Regular',sans-serif] font-normal gap-[32px] items-start leading-[1.5] pb-[16px] relative shrink-0 text-[14px] text-black whitespace-nowrap" data-name="Row">
      <FooterLinks />
      <p className="relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        © 2025 Astra Film Festival. All rights reserved.
      </p>
    </div>
  );
}

function Credits() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start px-[20px] relative shrink-0" data-name="Credits">
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-1.5px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 288 1.5">
            <line id="Divider" stroke="var(--stroke-0, black)" strokeWidth="1.5" x2="288" y1="0.75" y2="0.75" />
          </svg>
        </div>
      </div>
      <Row1 />
    </div>
  );
}

function Home({ onViewChange }: { onViewChange?: (view: 'list' | 'calendar') => void }) {
  return (
    <div className="absolute content-stretch flex flex-col h-[9323px] items-start left-0 overflow-clip top-[64px]" data-name="Home">
      <Event1 onViewChange={onViewChange} />
      <Layout2 />
      <Container />
      <Layout />
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[375px]" data-name="Footer / 3 /">
        <Footer />
        <Layout1 />
        <Content12 />
        <Credits />
      </div>
    </div>
  );
}

function LogoAstraFilm() {
  return (
    <div className="bg-[#231f20] h-full relative shrink-0 w-[10px]" data-name="Logo Astra Film">
      <div className="flex flex-col justify-center size-full">
        <div className="size-full" />
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute inset-[0_43.53%_56.99%_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.9205 12.9041">
        <g id="Group">
          <path d={svgPaths.p1b1a9300} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p18c60e80} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p2e68ca00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p1c5c4d80} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p19e168f0} fill="var(--fill-0, white)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[0.48%_0_57.46%_62.39%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.5816 12.6185">
        <g id="Group">
          <path d={svgPaths.p3c748980} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p1afb1d00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p5a34a00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p219c0aa0} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[0_0_56.99%_0]" data-name="Group">
      <Group7 />
      <Group8 />
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute inset-[56.98%_20.83%_0.01%_0.49%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 59.7944 12.9041">
        <g id="Group">
          <path d={svgPaths.p255cb500} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2f82adc0} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p3d707f00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p218bfa70} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p28b65b00} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.pf5f5700} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p1ee3d600} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p24f3fa00} fill="var(--fill-0, white)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function Logo1() {
  return (
    <div className="h-[30px] overflow-clip relative shrink-0 w-[76px]" data-name="Logo">
      <Group6 />
      <Group9 />
    </div>
  );
}

function Layer21() {
  return (
    <div className="h-[20px] relative shrink-0 w-[63px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 63 20">
        <g clipPath="url(#clip0_7_6930)" id="Layer_1">
          <path d={svgPaths.p115a1f20} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p92f6000} fill="var(--fill-0, black)" id="Vector_2" />
          <path d={svgPaths.p26a25c00} fill="var(--fill-0, black)" id="Vector_3" />
          <path d={svgPaths.p3ba2b880} fill="var(--fill-0, black)" id="Vector_4" />
          <path d={svgPaths.p30da3900} fill="var(--fill-0, black)" id="Vector_5" />
          <path d={svgPaths.p299421f0} fill="var(--fill-0, black)" id="Vector_6" />
          <path d={svgPaths.p26608180} fill="var(--fill-0, black)" id="Vector_7" />
          <path d={svgPaths.p6be6d00} fill="var(--fill-0, black)" id="Vector_8" />
          <path d={svgPaths.p1baf4400} fill="var(--fill-0, black)" id="Vector_9" />
          <path d={svgPaths.p29469b00} fill="var(--fill-0, black)" id="Vector_10" />
          <path d={svgPaths.p3f46ccf0} fill="var(--fill-0, black)" id="Vector_11" />
          <path d={svgPaths.p3421a700} fill="var(--fill-0, black)" id="Vector_12" />
          <path d={svgPaths.p280fb140} fill="var(--fill-0, black)" id="Vector_13" />
          <path d={svgPaths.p19b9df00} fill="var(--fill-0, black)" id="Vector_14" />
          <path d={svgPaths.p31411500} fill="var(--fill-0, black)" id="Vector_15" />
          <path d={svgPaths.p24977200} fill="var(--fill-0, black)" id="Vector_16" />
          <path d={svgPaths.p7943300} fill="var(--fill-0, black)" id="Vector_17" />
          <path d={svgPaths.p3a672700} fill="var(--fill-0, black)" id="Vector_18" />
          <path d={svgPaths.p149a0f30} fill="var(--fill-0, black)" id="Vector_19" />
          <path d={svgPaths.p374e8370} fill="var(--fill-0, black)" id="Vector_20" />
          <path d={svgPaths.p2d2ce700} fill="var(--fill-0, black)" id="Vector_21" />
          <path d={svgPaths.p193dbc00} fill="var(--fill-0, white)" id="Vector_22" />
          <path d={svgPaths.pe239d00} fill="var(--fill-0, white)" id="Vector_23" />
          <path d={svgPaths.p319a2f80} fill="var(--fill-0, white)" id="Vector_24" />
          <path d={svgPaths.p1fff0b00} fill="var(--fill-0, white)" id="Vector_25" />
          <path d={svgPaths.p6cd3600} fill="var(--fill-0, white)" id="Vector_26" />
        </g>
        <defs>
          <clipPath id="clip0_7_6930">
            <rect fill="white" height="20" width="63" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Descriptor() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[38px] items-start justify-center pt-[4px] relative shrink-0 w-[103px]" data-name="Descriptor">
      <Layer21 />
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex gap-[14px] h-[38px] items-center pr-[20px] relative shrink-0" data-name="Logo">
      <Logo1 />
      <Descriptor />
    </div>
  );
}

function LogoAff() {
  return (
    <div className="bg-[#d22729] flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Logo AFF">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[6px] items-start justify-center px-[14px] py-[26px] relative size-full">
          <Logo />
        </div>
      </div>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute inset-[0_43.53%_57.01%_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5897 6.87775">
        <g id="Group">
          <path d={svgPaths.p347e0300} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p180c00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p30718200} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p164b5f80} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p27059800} fill="var(--fill-0, white)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute inset-[0.48%_0_57.49%_62.39%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.043 6.72552">
        <g id="Group">
          <path d={svgPaths.pe0ed800} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p129b7b00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p11914300} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p1b303e80} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents inset-[0_0_57.01%_0]" data-name="Group">
      <Group11 />
      <Group12 />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute inset-[57.01%_37.63%_0_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.9491 6.87889">
        <g id="Group">
          <g id="Group_2">
            <path d={svgPaths.p2bc7bb00} fill="var(--fill-0, white)" id="Vector" />
            <path d={svgPaths.p3c73cb00} fill="var(--fill-0, white)" id="Vector_2" />
            <path d={svgPaths.p2b81d780} fill="var(--fill-0, white)" id="Vector_3" />
            <path d={svgPaths.p25a62f00} fill="var(--fill-0, white)" id="Vector_4" />
            <path d={svgPaths.p3f1c3900} fill="var(--fill-0, white)" id="Vector_5" />
          </g>
          <path d={svgPaths.p312881f0} fill="var(--fill-0, white)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function IsolationMode2() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-[40px]" data-name="Isolation_Mode">
      <Group10 />
      <Group13 />
    </div>
  );
}

function LogoAfj() {
  return (
    <div className="bg-[#ff9819] h-full relative shrink-0" data-name="Logo AFJ">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[6px] h-full items-start justify-center px-[10px] py-[26px] relative">
          <IsolationMode2 />
        </div>
      </div>
    </div>
  );
}

function IconMenu() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Icon / menu">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Icon / menu">
          <path d={svgPaths.p30684680} fill="var(--fill-0, #231F20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function NavLinkDropdown() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[64px]" data-name="Nav Link Dropdown">
      <IconMenu />
    </div>
  );
}

function BurgerMenu() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="Burger menu">
      <NavLinkDropdown />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex h-[64px] items-center relative shrink-0 w-full z-[1]" data-name="Container 1">
      <LogoAstraFilm />
      <LogoAff />
      <LogoAfj />
      <BurgerMenu />
    </div>
  );
}

function UiNavbarAffMobileV() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[64px] isolate items-center left-0 top-0 w-[375px]" data-name="UI-Navbar-AFF-Mobile-v1">
      <Container3 />
    </div>
  );
}

export default function AffCalendarV1Mobile({ onViewChange }: { onViewChange?: (view: 'list' | 'calendar') => void }) {
  return (
    <div className="bg-white relative size-full" data-name="AFF-Calendar-v1-mobile">
      <Home onViewChange={onViewChange} />
      <div className="absolute h-[64px] left-0 top-0 w-[375px] z-50" data-name="Header navi mobile">
        <UiNavbarAffMobileV />
      </div>
    </div>
  );
}