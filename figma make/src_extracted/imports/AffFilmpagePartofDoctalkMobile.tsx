import svgPaths from "./svg-3rdow6z7je";
import imgTabPane1 from "figma:asset/5a4d6b9761a7436a8d25d925dbc2b3c83d966b3a.png";
import imgPlaceholderImage from "figma:asset/a801f476ce5deed66e2e152b34bc2e924b281894.png";
import imgPlaceholderLightbox from "figma:asset/b4d0118543bc011744949ebbf871f95430182503.png";
import imgPlaceholderImage1 from "figma:asset/ecbfd5804834c7b69e285cff60baec6877c20d81.png";

function TaglineWrapper() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Tagline Wrapper">
      <p className="flex-[1_0_0] font-['Barlow:Bold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[16px]">Elizabeth Nichols / United States / 2024 / 84 min</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[36px] text-black w-full">Lecții de zbor</p>
      <TaglineWrapper />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] w-full">Un portret tușant al iconului cultural boem Philly Abe, un star al cinemaului underground, artistă și muziciană punk No Wave, care vorbește despre spirit contestatar, ireverență și fragilitate.</p>
    </div>
  );
}

function SectionTitle() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section Title">
      <Content1 />
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex gap-[14px] items-center relative shrink-0" data-name="Actions">
      <div className="bg-[#d22729] content-stretch flex h-[28px] items-center justify-center overflow-clip px-[24px] py-[12px] relative shrink-0" data-name="Button">
        <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Competiția România</p>
      </div>
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Actions">
      <div className="bg-[#ff9819] content-stretch flex h-[28px] items-center justify-center overflow-clip px-[24px] py-[12px] relative shrink-0" data-name="Button">
        <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Voci emergente ale Filmului Documentar</p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0">
      <Actions />
      <Actions1 />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Content">
      <SectionTitle />
      <Frame7 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="h-[447px] relative shrink-0 w-full" data-name="Tab Pane 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTabPane1} />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Content />
      <Container1 />
    </div>
  );
}

function Image() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Image">
      <div className="h-[119px] relative shrink-0 w-[89px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#ff9891] content-stretch flex gap-[8px] h-[28px] items-center justify-center overflow-clip px-[8px] py-[5px] relative shrink-0" data-name="Button">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">DocTalks</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full">
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap">Parte din</p>
      <Button />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start py-[6px] relative shrink-0">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#231f20] text-[16px] w-[177px]">29 OCT 2025, 19:00</p>
    </div>
  );
}

function Date() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative" data-name="Date">
      <Frame10 />
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#231f20] text-[20px] whitespace-nowrap">DocTalk Estici în Vest</p>
      <Frame />
    </div>
  );
}

function Content2() {
  return (
    <div className="h-[16px] relative shrink-0 w-[17px]" data-name="Content">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
        <g id="Content">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#f4f2f2] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[19px] items-center pr-[20px] relative w-full">
          <Image />
          <Date />
          <Content2 />
        </div>
      </div>
    </div>
  );
}

function Layout1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] h-[1023px] items-start overflow-clip px-[20px] py-[32px] relative shrink-0 w-[375px]" data-name="Layout / 510 /">
      <Container />
      <Frame6 />
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px relative" data-name="Column">
      <p className="flex-[1_0_0] font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-h-px min-w-px not-italic relative text-[32px] text-black">Proiecții</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end py-[7px] relative shrink-0">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap">Vezi tot programul</p>
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex gap-[20px] items-start justify-center relative shrink-0 w-full" data-name="Content">
      <Column />
      <Frame2 />
    </div>
  );
}

function Content25() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center overflow-clip p-[20px] relative shrink-0 w-[375px]" data-name="Content / 25 /">
      <Content3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="content-stretch flex flex-col h-full items-start py-[6px] relative">
        <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#231f20] text-[16px] w-[177px]">Filarmonica de Stat Sibiu - Sala Thalia</p>
      </div>
    </div>
  );
}

function Date1() {
  return (
    <div className="content-stretch flex flex-col h-[85px] items-start justify-center overflow-clip relative shrink-0 w-[210px]" data-name="Date">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] min-w-full not-italic relative shrink-0 text-[#231f20] text-[24px] w-[min-content]">21 OCT, 18:00</p>
      <Frame1 />
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-col font-['Barlow:Regular',sans-serif] items-start leading-[1.5] not-italic relative shrink-0 text-[#231f20] w-full" data-name="Content">
      <p className="min-w-full relative shrink-0 text-[16px] w-[min-content]">Proiecție</p>
      <p className="min-w-full relative shrink-0 text-[16px] w-[min-content]">{`Q&A`}</p>
      <div className="relative shrink-0 text-[11px] w-[267px]">
        <p className="mb-0">Prezintă: Teodora Minea</p>
        <p>Invitați: Luiza Pârvu</p>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col h-[85px] items-start relative shrink-0 w-full" data-name="Content">
      <Content6 />
    </div>
  );
}

function Card() {
  return (
    <div className="bg-[#f4f2f2] content-stretch flex flex-col gap-[20px] items-start justify-center overflow-clip p-[32px] relative shrink-0 w-[336px]" data-name="Card">
      <Date1 />
      <div className="flex items-center justify-center relative shrink-0 w-full">
        <div className="flex-none rotate-180 w-full">
          <div className="h-0 relative w-full" data-name="Divider">
            <div className="absolute inset-[-1.5px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 272 1.5">
                <line id="Divider" stroke="var(--stroke-0, black)" strokeDasharray="1 6" strokeLinecap="round" strokeWidth="1.5" x1="0.75" x2="271.25" y1="0.75" y2="0.75" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Content5 />
      <div className="bg-[#d22729] content-stretch flex h-[54px] items-center justify-end px-[20px] py-[12px] relative shrink-0" data-name="Button">
        <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Cumpără Bilet</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="content-stretch flex flex-col h-full items-start py-[6px] relative">
        <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#231f20] text-[16px] w-[177px]">Filarmonica de Stat Sibiu - Sala Thalia</p>
      </div>
    </div>
  );
}

function Date2() {
  return (
    <div className="content-stretch flex flex-col h-[85px] items-start justify-center overflow-clip relative shrink-0 w-[210px]" data-name="Date">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] min-w-full not-italic relative shrink-0 text-[#231f20] text-[24px] w-[min-content]">23 OCT, 21:30</p>
      <Frame3 />
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] w-full">Proiecție</p>
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Content8 />
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-[#f4f2f2] relative shrink-0 w-full" data-name="Card">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[20px] items-start justify-center p-[32px] relative w-full">
          <Date2 />
          <div className="flex items-center justify-center relative shrink-0 w-full">
            <div className="flex-none rotate-180 w-full">
              <div className="h-0 relative w-full" data-name="Divider">
                <div className="absolute inset-[-1.5px_0_0_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 272 1.5">
                    <line id="Divider" stroke="var(--stroke-0, black)" strokeDasharray="1 6" strokeLinecap="round" strokeWidth="1.5" x1="0.75" x2="271.25" y1="0.75" y2="0.75" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <Content7 />
          <div className="bg-[#d22729] content-stretch flex h-[54px] items-center justify-end px-[20px] py-[12px] relative shrink-0" data-name="Button">
            <div aria-hidden="true" className="absolute border-[#d22729] border-[1.5px] border-solid inset-[-1.5px] pointer-events-none" />
            <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Cumpără Bilet</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pb-[24px] px-[20px] relative shrink-0" data-name="Content">
      <Card />
      <Card1 />
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Column">
      <p className="flex-[1_0_0] font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-h-px min-w-px not-italic relative text-[32px] text-black">Despre film</p>
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] w-full">Septuagenara Philly Abe riscă să-și piardă apartamentul cu chirie fixă din Lower East Side. Cândva un star al peisajului cultural efervescent din anii ’80-’90, Abe a lucrat ca muziciană și a jucat în filme independente făcute de cineasta Todd Verrow, Nelson Sullivan sau George Kuchar. În continuare o voce activă a protestului și artistă mixed-media, o întâlnește pe regizoarea Elizabeth Nichols, cu care are o legătură afectivă timp de mai mulți ani. Flying Lessons începe ca un demers de critică a gentrificării corporatiste din New York și, prin îmbinarea de materiale audiovizuale de arhivă și confesiuni din prezent, se transformă pe parcurs într-un portret tandru despre anarhie și sensibilitate.</p>
    </div>
  );
}

function RichText() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Rich Text">
      <Content10 />
    </div>
  );
}

function ListItem() {
  return (
    <div className="content-stretch flex items-center justify-between py-[20px] relative shrink-0 w-full" data-name="List Item">
      <div aria-hidden="true" className="absolute border-black border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">Producător</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-black text-right whitespace-nowrap">Elizabeth Nichols, Barsoumian Alik</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="content-stretch flex items-center justify-between py-[20px] relative shrink-0 w-full" data-name="List Item">
      <div aria-hidden="true" className="absolute border-black border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">Casa de producție</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-black text-right whitespace-nowrap">Flying Lessons LLC</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col font-['Barlow:Regular',sans-serif] gap-[20px] items-start leading-[1.4] not-italic relative shrink-0 text-[14px] text-black w-[148.5px] whitespace-nowrap">
      <p className="relative shrink-0">Editor</p>
      <p className="relative shrink-0">Sunet</p>
      <p className="relative shrink-0">Imagine</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col font-['Barlow:Bold',sans-serif] gap-[20px] items-end leading-[1.5] not-italic relative shrink-0 text-[14px] text-black text-right w-[134px] whitespace-nowrap">
      <p className="relative shrink-0">Luiza Parvu</p>
      <p className="relative shrink-0">Cisela Fulla-Sylvestre, Henry Bellingham</p>
      <p className="relative shrink-0">Elizabeth Nichols</p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="content-stretch flex items-center justify-between py-[20px] relative shrink-0 w-full" data-name="List Item">
      <div aria-hidden="true" className="absolute border-black border-solid border-t inset-0 pointer-events-none" />
      <Frame8 />
      <Frame9 />
    </div>
  );
}

function ListItem3() {
  return (
    <div className="content-stretch flex items-center justify-between py-[20px] relative shrink-0 w-full" data-name="List Item">
      <div aria-hidden="true" className="absolute border-black border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">Press kit</p>
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-black text-right underline whitespace-nowrap">Descarcă</p>
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0 w-full" data-name="List">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <ListItem />
      <ListItem1 />
      <ListItem2 />
      <ListItem3 />
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start justify-center relative shrink-0 w-full" data-name="Column">
      <RichText />
      <List />
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0 w-full" data-name="Content">
      <Column1 />
      <Column2 />
    </div>
  );
}

function PlayButton() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[120px] left-[calc(50%+0.5px)] top-1/2 w-[160px]" data-name="Play Button">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 160 120">
        <g id="Play Button">
          <path clipRule="evenodd" d={svgPaths.p2123df00} fill="var(--fill-0, black)" fillOpacity="0.15" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function PlayButton1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+0.5px)] size-[64px] top-1/2" data-name="Play Button">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g id="Play Button">
          <path clipRule="evenodd" d={svgPaths.p229d4300} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function PlaceholderLightbox() {
  return (
    <div className="h-[188px] overflow-clip relative shrink-0 w-full" data-name="Placeholder Lightbox">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPlaceholderLightbox} />
        </div>
        <div className="absolute bg-[rgba(0,0,0,0.5)] inset-0" />
      </div>
      <PlayButton />
      <PlayButton1 />
    </div>
  );
}

function Content26() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[48px] items-center overflow-clip pb-[40px] pt-[20px] px-[20px] relative shrink-0 w-[375px]" data-name="Content / 25 /">
      <Content9 />
      <PlaceholderLightbox />
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[36px] text-black w-full">Pe aceeași temă</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end pb-[7px] relative shrink-0">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap">Vezi tot</p>
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function SectionTitle1() {
  return (
    <div className="content-stretch flex gap-[12px] items-end relative shrink-0 w-full" data-name="Section Title">
      <Content11 />
      <Frame4 />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Title">
      <SectionTitle1 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[16px] w-full">{`Alice On & Off`}</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[12px] w-full">Isabela Tent / România / 2024 / 86 min</p>
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header />
    </div>
  );
}

function Product() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[158px]" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content13 />
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[16px] w-full">{`Alice On & Off`}</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[12px] w-full">Isabela Tent / România / 2024 / 86 min</p>
    </div>
  );
}

function Content14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header1 />
    </div>
  );
}

function Product1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content14 />
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex gap-[20px] h-[283px] items-start relative shrink-0 w-[335px]" data-name="Column">
      <Product />
      <Product1 />
    </div>
  );
}

function Header2() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[16px] w-full">{`Alice On & Off`}</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[12px] w-full">Isabela Tent / România / 2024 / 86 min</p>
    </div>
  );
}

function Content15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header2 />
    </div>
  );
}

function Product2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[158px]" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content15 />
    </div>
  );
}

function Header3() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[16px] w-full">{`Alice On & Off`}</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[12px] w-full">Isabela Tent / România / 2024 / 86 min</p>
    </div>
  );
}

function Content16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header3 />
    </div>
  );
}

function Product3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content16 />
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex gap-[20px] h-[283px] items-start relative shrink-0 w-[335px]" data-name="Column">
      <Product2 />
      <Product3 />
    </div>
  );
}

function Content12() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <Column3 />
      <Column4 />
    </div>
  );
}

function Event() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[40px] items-start overflow-clip pb-[32px] pt-[20px] px-[20px] relative shrink-0 w-[375px]" data-name="Event / 20 /">
      <Title />
      <Content12 />
    </div>
  );
}

function Content17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[36px] text-black w-full">Din aceeași secțiune competițională</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end pb-[7px] relative shrink-0">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap">Vezi tot</p>
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function SectionTitle2() {
  return (
    <div className="content-stretch flex gap-[12px] items-end relative shrink-0 w-full" data-name="Section Title">
      <Content17 />
      <Frame5 />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Title">
      <SectionTitle2 />
    </div>
  );
}

function Header4() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[16px] w-full">{`Alice On & Off`}</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[12px] w-full">Isabela Tent / România / 2024 / 86 min</p>
    </div>
  );
}

function Content19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header4 />
    </div>
  );
}

function Product4() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[158px]" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content19 />
    </div>
  );
}

function Header5() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[16px] w-full">{`Alice On & Off`}</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[12px] w-full">Isabela Tent / România / 2024 / 86 min</p>
    </div>
  );
}

function Content20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header5 />
    </div>
  );
}

function Product5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content20 />
    </div>
  );
}

function Column5() {
  return (
    <div className="content-stretch flex gap-[20px] h-[283px] items-start relative shrink-0 w-[335px]" data-name="Column">
      <Product4 />
      <Product5 />
    </div>
  );
}

function Header6() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[16px] w-full">{`Alice On & Off`}</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[12px] w-full">Isabela Tent / România / 2024 / 86 min</p>
    </div>
  );
}

function Content21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header6 />
    </div>
  );
}

function Product6() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[158px]" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content21 />
    </div>
  );
}

function Header7() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[16px] w-full">{`Alice On & Off`}</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[12px] w-full">Isabela Tent / România / 2024 / 86 min</p>
    </div>
  );
}

function Content22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header7 />
    </div>
  );
}

function Product7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content22 />
    </div>
  );
}

function Column6() {
  return (
    <div className="content-stretch flex gap-[20px] h-[283px] items-start relative shrink-0 w-[335px]" data-name="Column">
      <Product6 />
      <Product7 />
    </div>
  );
}

function Content18() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <Column5 />
      <Column6 />
    </div>
  );
}

function Event1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[40px] items-start overflow-clip pb-[32px] pt-[20px] px-[20px] relative shrink-0 w-[375px]" data-name="Event / 20 /">
      <Title1 />
      <Content18 />
    </div>
  );
}

function Content23() {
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

function Container3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#231f20] text-[12px] whitespace-pre-wrap">
        <span className="leading-[1.5]">{`Prin înscrierea la newsletter, ești de acord cu  `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">Politica de Confidențialitate</span>
      </p>
    </div>
  );
}

function Actions2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Actions">
      <Form />
      <Container3 />
    </div>
  );
}

function Newsletter() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Newsletter">
      <Content23 />
      <Actions2 />
    </div>
  );
}

function Container2() {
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
        <Container2 />
      </div>
    </div>
  );
}

function Content27() {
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
      <Content27 />
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-[-1.5px] pointer-events-none" />
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Donează</p>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white underline whitespace-nowrap">Contactează-ne</p>
    </div>
  );
}

function Actions3() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Actions">
      <Button1 />
      <Button2 />
    </div>
  );
}

function Content24() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Content">
      <SectionTitle3 />
      <Actions3 />
    </div>
  );
}

function Layout() {
  return (
    <div className="bg-[#d22727] relative shrink-0 w-full" data-name="Layout / 39 /">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[30px] relative w-full">
          <Content24 />
        </div>
      </div>
    </div>
  );
}

function Group() {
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

function Group1() {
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

function IsolationMode() {
  return (
    <div className="h-[30px] overflow-clip relative shrink-0 w-[177px]" data-name="Isolation_Mode">
      <Group />
      <Group1 />
    </div>
  );
}

function Content30() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 text-[14px] w-full" data-name="Content">
      <p className="font-['Barlow:SemiBold',sans-serif] relative shrink-0 text-[#231f20] w-full">Adresă:</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-black w-full">11 Piața Mică, Sibiu, Romania</p>
    </div>
  );
}

function Content29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Content30 />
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

function Column7() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-name="Column">
      <IsolationMode />
      <Content29 />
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

function Column8() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start overflow-clip relative shrink-0 w-full" data-name="Column">
      <LinkList />
      <LinkList1 />
    </div>
  );
}

function Content28() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[48px] items-start px-[20px] py-[34px] relative w-full">
        <Column7 />
        <Column8 />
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

function Home() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip top-[64px]" data-name="Home">
      <Layout1 />
      <Content25 />
      <Content4 />
      <Content26 />
      <Event />
      <Event1 />
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[375px]" data-name="Footer / 3 /">
        <Footer />
        <Layout />
        <Content28 />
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

function Group3() {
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

function Group4() {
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

function Group2() {
  return (
    <div className="absolute contents inset-[0_0_56.99%_0]" data-name="Group">
      <Group3 />
      <Group4 />
    </div>
  );
}

function Group5() {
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
      <Group2 />
      <Group5 />
    </div>
  );
}

function Layer() {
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
      <Layer />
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

function Group7() {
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

function Group8() {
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

function Group6() {
  return (
    <div className="absolute contents inset-[0_0_57.01%_0]" data-name="Group">
      <Group7 />
      <Group8 />
    </div>
  );
}

function Group9() {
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

function IsolationMode1() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-[40px]" data-name="Isolation_Mode">
      <Group6 />
      <Group9 />
    </div>
  );
}

function LogoAfj() {
  return (
    <div className="bg-[#ff9819] h-full relative shrink-0" data-name="Logo AFJ">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[6px] h-full items-start justify-center px-[10px] py-[26px] relative">
          <IsolationMode1 />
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

function Container4() {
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
      <Container4 />
    </div>
  );
}

export default function AffFilmpagePartofDoctalkMobile() {
  return (
    <div className="bg-white relative size-full" data-name="AFF-filmpage-partof-doctalk-mobile">
      <Home />
      <div className="absolute h-[64px] left-0 top-0 w-[375px]" data-name="Header navi mobile">
        <UiNavbarAffMobileV />
      </div>
    </div>
  );
}