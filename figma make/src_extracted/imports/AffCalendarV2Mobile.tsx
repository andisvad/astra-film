import svgPaths from "./svg-x0jqrvbfqc";
import imgPlaceholderImage from "figma:asset/5a4d6b9761a7436a8d25d925dbc2b3c83d966b3a.png";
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
          <path d={svgPaths.p4332700} fill="var(--fill-0, #231F20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function IconGridAlt1() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Icon / grid-alt">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Icon / grid-alt">
          <rect fill="#D22729" height="30" width="30" />
          <path d={svgPaths.peb0fa00} fill="var(--fill-0, white)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function Frame9({ onViewChange }: { onViewChange?: (view: 'list' | 'calendar') => void }) {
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
      <Frame9 onViewChange={onViewChange} />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center pr-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`OCT `}</p>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">{`19 `}</p>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`20 `}</p>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`21 `}</p>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`22 `}</p>
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`23 `}</p>
    </div>
  );
}

function Button6() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`24 `}</p>
    </div>
  );
}

function Button7() {
  return (
    <div className="content-stretch flex items-center justify-center px-[10px] py-[8px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`25 `}</p>
    </div>
  );
}

function Button8() {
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
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
      <Button7 />
      <Button8 />
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-[#f4f2f2] flex-[1_0_0] min-h-px min-w-px relative" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#231f20] border-b-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[36px] py-[8px] relative w-full">
          <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[12px] whitespace-nowrap">Astra Film Cinema</p>
        </div>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative w-full">
          <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Filarmonica - Sala Thalia</p>
        </div>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="bg-[#f4f2f2] flex-[1_0_0] min-h-px min-w-px relative" data-name="Button">
      <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative w-full">
          <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Astra Dome</p>
        </div>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative w-full">
          <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Cinegold 5</p>
        </div>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="bg-[#f4f2f2] flex-[1_0_0] min-h-px min-w-px relative" data-name="Button">
      <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative w-full">
          <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Cinegold 7</p>
        </div>
      </div>
    </div>
  );
}

function Button14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative w-full">
          <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Filarmonica - Chimniță</p>
        </div>
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="bg-[#f4f2f2] flex-[1_0_0] min-h-px min-w-px relative" data-name="Button">
      <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative w-full">
          <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Forumul German - Sala Oglinzilor</p>
        </div>
      </div>
    </div>
  );
}

function Data1() {
  return (
    <div className="content-stretch flex items-center pt-[20px] relative shrink-0 w-full" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#231f20] border-b-[0.5px] border-solid inset-0 pointer-events-none" />
      <Button9 />
      <Button10 />
      <Button11 />
      <Button12 />
      <Button13 />
      <Button14 />
      <Button15 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button16() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute bg-[rgba(255,152,25,0.3)] content-stretch flex flex-col h-[480px] items-start left-[10px] pb-[10px] pt-[5px] px-[10px] top-[1698.5px] w-[138px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">19:30 - 22:35</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Henry Fonda președinte</p>
      <Frame15 />
      <Button16 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button17() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="absolute bg-[rgba(255,152,25,0.3)] content-stretch flex flex-col h-[228px] items-start left-[10px] pb-[10px] pt-[5px] px-[10px] top-[1384.5px] w-[138px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">17:30 - 18:54</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Lecții de zbor</p>
      <Frame18 />
      <Button17 />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">{`Q&A`}</p>
      <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[9px] w-[267px]">
        <p className="mb-0">Prezintă: Teodora Minea</p>
        <p>Invitați: Luiza Pârvu</p>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button18() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute bg-[rgba(255,152,25,0.3)] content-stretch flex flex-col h-[242px] items-start left-[10px] pb-[10px] pt-[5px] px-[10px] top-[976.5px] w-[138px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">15:00 - 16:30</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Nu sunt tot ce-aș vrea să fiu</p>
      <Frame19 />
      <Button18 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button19() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute bg-[rgba(255,152,25,0.3)] content-stretch flex flex-col h-[237px] items-start left-[10px] pb-[10px] pt-[5px] px-[10px] top-[331.5px] w-[138px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">11:00 - 12:30</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Fragmente pe gheață</p>
      <Frame20 />
      <Button19 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button20() {
  return (
    <div className="bg-[#d22729] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Competiția România</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute bg-[rgba(210,39,41,0.3)] content-stretch flex flex-col h-[268px] items-start left-[10px] pb-[10px] pt-[5px] px-[10px] top-[655.5px] w-[138px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">13:00 - 14:40</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">24 de ore</p>
      <Frame21 />
      <Button20 />
    </div>
  );
}

function Title() {
  return (
    <div className="bg-[#f4f2f2] flex-[1_0_0] h-[2485px] min-h-px min-w-px relative" data-name="Title">
      <Frame16 />
      <Frame17 />
      <Frame14 />
      <Frame12 />
      <Frame13 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button21() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute bg-[rgba(255,152,25,0.3)] content-stretch flex flex-col h-[221px] items-start left-[9.57px] pb-[10px] pt-[5px] px-[10px] top-[1927.5px] w-[138px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">21:00 - 22:17</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Savannah și muntele</p>
      <Frame23 />
      <Button21 />
    </div>
  );
}

function Button22() {
  return (
    <div className="bg-[#ff9891] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">DocTalks</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute bg-[rgba(255,152,145,0.3)] content-stretch flex flex-col h-[371px] items-start left-0 overflow-clip pb-[10px] pt-[5px] px-[10px] top-0 w-[138px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">18:00 - 20:30</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">DocTalk Estici în vest</p>
      <Button22 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute content-stretch flex flex-col h-[158px] items-start left-[9px] pb-[10px] pt-[5px] px-[10px] top-[84px] w-[120px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">18:00 - 19:30</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Tata</p>
      <Frame26 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px]">60 min</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute content-stretch flex flex-col h-[129px] items-start left-[9px] pb-[10px] pt-[5px] px-[10px] top-[242px] w-[120px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">19:30 - 20:30</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Discuție Panel</p>
      <Frame28 />
      <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[9px] w-[110px]">
        <p className="mb-0">Moderator: Teodora Minea</p>
        <p>Invitați: Luiza Pârvu, Marian Dumitrescu, Ionela Stănculescu</p>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="absolute h-[371px] left-[9.57px] top-[1454.5px] w-[138px]">
      <Frame24 />
      <Frame25 />
      <Frame27 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px]">89 min</p>
    </div>
  );
}

function Button23() {
  return (
    <div className="bg-[#a31a1c] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">DocSchool</p>
    </div>
  );
}

function Frame29() {
  return (
    <div className="absolute bg-[rgba(163,26,28,0.3)] content-stretch flex flex-col h-[238px] items-start left-[9.57px] pb-[10px] pt-[5px] px-[10px] top-[1143.5px] w-[138px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">16:00 - 17:29</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">{`Albastru & Pensule și ambalaje & Cei de sus`}</p>
      <Frame30 />
      <Button23 />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">Pachet de filme</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">{`Q&A`}</p>
    </div>
  );
}

function Title1() {
  return (
    <div className="flex-[1_0_0] h-[2485px] min-h-px min-w-px relative" data-name="Title">
      <Frame22 />
      <Frame39 />
      <Frame29 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Frame31() {
  return (
    <div className="absolute bg-[rgba(214,42,249,0.3)] content-stretch flex flex-col h-[127px] items-start left-[10.43px] overflow-clip pb-[10px] pt-[5px] px-[10px] top-[2094px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">22:00 - 22:46</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Spațiu imposibil</p>
      <Frame32 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="absolute bg-[rgba(214,42,249,0.3)] content-stretch flex flex-col h-[97px] items-start left-[10.43px] overflow-clip pb-[10px] pt-[5px] px-[10px] top-[1928px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">21:00 - 21:27</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Distopii locale într-o utopie globală</p>
      <Frame34 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Frame35() {
  return (
    <div className="absolute bg-[rgba(214,42,249,0.3)] content-stretch flex flex-col h-[105px] items-start left-[10.43px] overflow-clip pb-[10px] pt-[5px] px-[10px] top-[1762px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">20:00 - 20:27</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Biosfera întunecată</p>
      <Frame36 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Frame37() {
  return (
    <div className="absolute bg-[rgba(214,42,249,0.3)] content-stretch flex flex-col h-[90px] items-start left-[10.43px] overflow-clip pb-[10px] pt-[5px] px-[10px] top-[1609px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">19:00 - 19:26</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Dumnezeu, știința și căutarea sensului vieții</p>
      <Frame38 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Frame40() {
  return (
    <div className="absolute bg-[rgba(214,42,249,0.3)] content-stretch flex flex-col h-[90px] items-start left-[10.43px] overflow-clip pb-[10px] pt-[5px] px-[10px] top-[1456px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">18:00 - 18:30</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Eclipsa totală: în căutarea somnului pierdut</p>
      <Frame41 />
    </div>
  );
}

function Title2() {
  return (
    <div className="bg-[#f4f2f2] flex-[1_0_0] h-[2485px] min-h-px min-w-px relative" data-name="Title">
      <Frame31 />
      <Frame33 />
      <Frame35 />
      <Frame37 />
      <Frame40 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button24() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Frame42() {
  return (
    <div className="absolute bg-[rgba(255,152,25,0.3)] content-stretch flex flex-col h-[210px] items-start left-[10.14px] pb-[10px] pt-[5px] px-[10px] top-[1869px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">20:30 - 21:52</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Shahid</p>
      <Frame43 />
      <Button24 />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">Proiecție</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">{`Q&A`}</p>
      <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[9px] w-[267px]">
        <p className="mb-0">Prezintă: Teodora Minea</p>
        <p>Invitați: Luiza Pârvu</p>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button25() {
  return (
    <div className="bg-[#d22729] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Competiția România</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="absolute bg-[rgba(210,39,41,0.3)] content-stretch flex flex-col h-[255px] items-start left-[10.14px] pb-[10px] pt-[5px] px-[10px] top-[1456px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">18:00 - 19:38</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">Între tăcere și păcat</p>
      <Frame45 />
      <Button25 />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">Proiecție</p>
    </div>
  );
}

function Title3() {
  return (
    <div className="flex-[1_0_0] h-[2485px] min-h-px min-w-px relative" data-name="Title">
      <Frame42 />
      <Frame44 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px]">89 min</p>
    </div>
  );
}

function Button26() {
  return (
    <div className="bg-[#231f20] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Programe speciale</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="absolute bg-[rgba(35,31,32,0.3)] content-stretch flex flex-col h-[158px] items-start left-[9.86px] pb-[10px] pt-[5px] px-[10px] top-[2024px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">21:30 - 22:36</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[16px] text-black w-[min-content]">Excentric</p>
      <Frame47 />
      <Button26 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button27() {
  return (
    <div className="bg-[#ff9819] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Voci emergente</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="absolute bg-[rgba(255,152,25,0.3)] content-stretch flex flex-col h-[224px] items-start left-[9.86px] pb-[10px] pt-[5px] px-[10px] top-[1700px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">19:30 - 20:54</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] min-w-full not-italic relative shrink-0 text-[16px] text-black w-[min-content]">Shahid</p>
      <Frame49 />
      <Button27 />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">Proiecție</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">{`Q&A`}</p>
      <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[9px] w-[267px]">
        <p className="mb-0">Prezintă: Teodora Minea</p>
        <p>Invitați: Luiza Pârvu</p>
      </div>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[4px] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[7px] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Button28() {
  return (
    <div className="bg-[#1e90ff] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">Competiția Central și Est-Eur...</p>
    </div>
  );
}

function Frame50() {
  return (
    <div className="absolute bg-[rgba(30,144,255,0.3)] content-stretch flex flex-col h-[231px] items-start left-[9.86px] pb-[10px] pt-[5px] px-[10px] top-[1374px] w-[160px]">
      <div className="flex flex-col font-['Barlow:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">
        <p className="leading-[1.3]">17:30 - 18:54</p>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] min-w-full not-italic relative shrink-0 text-[16px] text-black w-[min-content]">Câinii latră, caravana trece</p>
      <Frame51 />
      <Button28 />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[12px] w-[min-content]">Proiecție</p>
    </div>
  );
}

function Title4() {
  return (
    <div className="bg-[#f4f2f2] flex-[1_0_0] h-[2485px] min-h-px min-w-px relative" data-name="Title">
      <Frame46 />
      <Frame48 />
      <Frame50 />
    </div>
  );
}

function Title5() {
  return <div className="flex-[1_0_0] h-[2485px] min-h-px min-w-px" data-name="Title" />;
}

function Title6() {
  return <div className="bg-[#f4f2f2] flex-[1_0_0] h-[2485px] min-h-px min-w-px" data-name="Title" />;
}

function EventDetails() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[2439px] items-start min-h-px min-w-px relative" data-name="Event details">
      <Title />
      <Title1 />
      <Title2 />
      <Title3 />
      <Title4 />
      <Title5 />
      <Title6 />
    </div>
  );
}

function Card() {
  return (
    <div className="content-stretch flex h-[2440px] items-center relative shrink-0 w-full" data-name="Card">
      <EventDetails />
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[40px] top-0 w-[1109px]">
      <Data1 />
      <Card />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col font-['Barlow:Regular',sans-serif] gap-[120px] items-center justify-center leading-[0] left-[-20px] not-italic pl-[20px] text-[#231f20] text-[12px] top-[54px] w-[60px]">
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">09:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">10:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">11:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">12:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">13:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">14:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">15:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">16:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">17:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">18:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">19:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">20:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">21:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">22:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">23:00</p>
      </div>
      <div className="flex flex-col h-[40px] justify-center relative shrink-0 w-full">
        <p className="leading-[1.3]">24:00</p>
      </div>
    </div>
  );
}

function Button29() {
  return (
    <div className="absolute h-[34px] left-0 top-0 w-[40px]" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="size-full" />
      </div>
    </div>
  );
}

function TabPane() {
  return (
    <div className="h-[2594px] relative shrink-0 w-[1315px]" data-name="Tab Pane 1">
      <Frame11 />
      <Frame10 />
      <Button29 />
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

function Title7() {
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

function Button30() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-end p-[8px] relative shrink-0" data-name="Button">
      <IconPurchaseTagAlt />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col h-[54px] items-end justify-end relative shrink-0">
      <Button30 />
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
      <div className="h-[210px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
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

function Button31() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-end p-[8px] relative shrink-0" data-name="Button">
      <IconPurchaseTagAlt1 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col h-[54px] items-end justify-end relative shrink-0">
      <Button31 />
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
      <div className="h-[210px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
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
      <Title7 />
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

function Card1() {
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
        <Card1 />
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

function Button32() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-[-1.5px] pointer-events-none" />
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Donează</p>
    </div>
  );
}

function Button33() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white underline whitespace-nowrap">Contactează-ne</p>
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Actions">
      <Button32 />
      <Button33 />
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

function Row() {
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
      <Row />
    </div>
  );
}

function Home({ onViewChange }: { onViewChange?: (view: 'list' | 'calendar') => void }) {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip top-[64px]" data-name="Home">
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

function Layer2() {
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
      <Layer2 />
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

export default function AffCalendarV2Mobile({ onViewChange }: { onViewChange?: (view: 'list' | 'calendar') => void }) {
  return (
    <div className="bg-white relative size-full" data-name="AFF-Calendar-v2-mobile">
      <Home onViewChange={onViewChange} />
      <div className="absolute h-[64px] left-0 top-0 w-[375px] z-50" data-name="Header navi mobile">
        <UiNavbarAffMobileV />
      </div>
    </div>
  );
}