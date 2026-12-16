import MobileNavigation, { ContentsLink } from "../MobileNavigation";
import { useActiveBreakpoint } from "./breakpoint";
const imgHeroSection = "/assets/0594ccf972d6aa74f238c831c727c0472226327c.avif";
const imgLandingPageDesktop = "/assets/e31672399bbc95f607270f352146a82cdcec5a2b.avif";
const imgLandingPageMobile = "/assets/8822d8d75cf90ef509b7550317ed322d7543623f.avif";
const imgPdpDesktop = "/assets/0da913846d347a807daaec15292cf5b77426ed5c.avif";
const imgLandingPageMobile1 = "/assets/189381186f74cc32254c07d00a1097d6e45550df.avif";
const imgCollectionPageMobile = "/assets/60bb6f5ec6e99add7e1e3e8202e1e01cd591d38b.avif";
const imgCartDesktop = "/assets/a3bee6024a4a86a13892dad46f103cbe84b5eac9.avif";
const imgHeaderFooterNavigationComponents1 = "/assets/7b72d1f89c7f93e6726981cbc574d80ccc491279.avif";
const imgButtonAndCardComponents = "/assets/b5a614f8362ac1e915783e6ed542642e8eae1293.avif";
const imgLogo = "/assets/ed8e8c1001b6416c59d36359b989092e5e821fbc.avif";
const imgColourPalette = "/assets/8990cba45b4ac0fde2c781c9616db0ac8b1e880a.avif";
const imgTypography = "/assets/eb8a473f8fa56a68149964f2c3d192ecd52369d2.avif";
const imgEngravingGiftModalDesktop = "/assets/55e5c664cc8a4cf412ccbaa67b9a9a6f06388d1b.avif";
const imgEngravingGiftModalMobile = "/assets/7a7c702189e19bbd84590868e068ececa3501754.avif";
const imgBookModalDesktop1 = "/assets/9fbf7753ef7a8681826244fa5bf3547eb10b4212.avif";


function MobileNavMobile() {
  return <MobileNavigation nodeId="12:1074" className="bg-white fixed left-0 right-0 top-0 z-[9999]" />;
}

function HeroSectionMobile() {
  return (
    <section className="block h-[292px] pointer-events-none relative shrink-0 w-full" data-name="Hero section" data-node-id="12:765">
      <img alt="Ormonde Jayne Website Hero" className="absolute inset-0 max-w-none object-cover size-full" src={imgHeroSection} fetchPriority="high" decoding="async" />
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0" />
    </section>
  );
}

function Frame13Mobile() {
  return (
    <div className="col-1 content-stretch cursor-pointer flex flex-col gap-[12px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-node-id="26:961">
      <a className="relative shrink-0 w-full" data-name="Link" href="#overview" data-node-id="26:933">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I26:933;1:316">
            <p className="leading-[1.2]">About project</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I26:933;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0 w-full" href="https://www.ormondejayne.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="26:946">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I26:946;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I26:946;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function ContentMobile1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="12:768">
      <Frame13Mobile />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="12:770">
        <h1 className="block leading-[1.1]">Ormonde Jayne</h1>
      </div>
    </div>
  );
}

function IntroSectionMobile() {
  return (
    <section className="relative shrink-0 w-full" data-name="Intro section" data-node-id="12:767">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile1 />
        </div>
      </div>
    </section>
  );
}

function ListMobile() {
  return (
    <ol className="col-1 content-stretch flex flex-col gap-[10px] items-start justify-self-stretch overflow-clip relative row-2 self-start shrink-0" data-name="List" data-node-id="20:314">
      <ContentsLink nodeId="50:432" className="block cursor-pointer size-full" number="01" />
      <ContentsLink nodeId="50:488" className="block cursor-pointer size-full" linkTitle="The Challenge" number="02" />
      <ContentsLink nodeId="50:443" className="block cursor-pointer size-full" linkTitle="What I did" number="03" />
      <ContentsLink nodeId="50:454" className="block cursor-pointer size-full" linkTitle="Key Design Decisions" number="04" />
      <ContentsLink nodeId="50:465" className="block cursor-pointer size-full" linkTitle="Outcome & Reflection" number="05" />
    </ol>
  );
}

function ContentMobile2() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="20:274">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[24px] text-black tracking-[-0.48px]" data-node-id="20:287">
        <h2 className="block leading-[1.2]">Contents</h2>
      </div>
      <ListMobile />
    </div>
  );
}

function TableOfContentsMobile() {
  return (
    <section aria-label="Table of contents" className="relative shrink-0 w-full" data-name="Table of contents" data-node-id="12:771">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile2 />
        </div>
      </div>
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
    </section>
  );
}

function BlockMobile() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Block" data-node-id="18:4588">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="18:4590">
        <h3 className="block leading-[1.2]">Luxury Ecommerce Website Redesign</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full whitespace-pre-wrap" data-node-id="18:4591">
        <p className="leading-[1.2] mb-0">{`Client: Ormonde Jayne, London-based niche perfume house `}</p>
        <p className="leading-[1.2] mb-0">{`Industry: Luxury ecommerce `}</p>
        <p className="leading-[1.2] mb-0">{`Market: Global (primarily UK) `}</p>
        <p className="leading-[1.2] mb-0">{`Platform: Shopify `}</p>
        <p className="leading-[1.2]">Role: UI Designer</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="18:4589">
        <p className="leading-[1.2] mb-0">{`Ormonde Jayne is a London-based niche perfume house with a strong, established brand. The existing website, however, didn’t fully reflect the premium quality of the products or communicate what makes the fragrances unique. `}</p>
        <p className="leading-[1.2]">
          <br aria-hidden />
          My task was to redesign the ecommerce experience to feel more modern, confident, and distinctly niche, while improving usability and supporting conversion.
        </p>
      </div>
    </div>
  );
}

function ContentMobile3() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="18:4587">
      <div className="col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="18:4593">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">01</span>
          <span className="leading-[1.1]">{` Overview`}</span>
        </h2>
      </div>
      <BlockMobile />
    </div>
  );
}

function OverviewSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Overview section" id="overview" tabIndex={-1} data-node-id="18:4586">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile3 />
        </div>
      </div>
    </section>
  );
}

function BlockMobile1() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Block" data-node-id="20:361">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="20:395">
        <p className="mb-0">
          <span className="leading-[1.2] text-black">The website</span>
          <span className="leading-[1.2]">{` felt visually bland compared to the strength of the brand.`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Brand guidelines</span>
          <span className="leading-[1.2]">{` were mainly created for offline use and needed digital interpretation.`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Key services</span>
          <span className="leading-[1.2]">{` like gifting and engraving were split across separate user journeys.`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p>
          <span className="leading-[1.2] text-black">Product information</span>
          <span className="leading-[1.2]">{` around ingredients, strength, and longevity wasn’t easy to understand for new customers`}</span>
        </p>
      </div>
    </div>
  );
}

function ContentMobile4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="20:359">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="20:360">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">02</span>
          <span className="leading-[1.1]">{` The Challenge`}</span>
        </h2>
      </div>
      <BlockMobile1 />
    </div>
  );
}

function TheChallengeSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="The Challenge section" id="the-challenge" tabIndex={-1} data-node-id="20:358">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile4 />
        </div>
      </div>
    </section>
  );
}

function BlockMobile2() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Block" data-node-id="20:442">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="20:492">
        <p className="leading-[1.2]">As the UI designer on the project, I was responsible for:</p>
      </div>
    </div>
  );
}

function ContentMobile5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="20:440">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="20:441">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">03</span>
          <span className="leading-[1.1]">{` What I did`}</span>
        </h2>
      </div>
      <BlockMobile2 />
    </div>
  );
}

function Frame1Mobile() {
  return (
    <div className="bg-[#e0e0e0] col-1 h-[440px] justify-self-stretch relative row-2 shrink-0" data-node-id="20:539">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] p-[16px] relative size-full">
          <div className="aspect-[223/902] col-[1/span_3] justify-self-stretch relative row-1 self-start shrink-0" data-name="Landing Page - Desktop" data-node-id="26:823">
            <img alt="Ormonde Jayne homepage design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingPageDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[63.75/913] col-4 justify-self-stretch relative row-1 self-start shrink-0" data-name="Landing Page - Mobile" data-node-id="26:814">
            <img alt="Ormonde Jayne homepage design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingPageMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7Mobile() {
  return (
    <div className="bg-[#e0e0e0] col-1 h-[440px] justify-self-stretch relative row-4 self-start shrink-0" data-node-id="26:841">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[16px] relative size-full">
          <div className="aspect-[540/1810] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="PDP - Desktop" data-node-id="39:280">
            <img alt="Ormonde Jayne product page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPdpDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[286/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Landing Page - Mobile" data-node-id="26:843">
            <img alt="Ormonde Jayne product page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingPageMobile1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5Mobile() {
  return (
    <div className="col-1 h-[744px] justify-self-stretch relative row-5 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="20:593">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="aspect-[390/2981] relative shrink-0 w-full" data-name="Collection Page - Mobile" data-node-id="39:290">
            <img alt="Ormonde Jayne collection page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCollectionPageMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Mobile() {
  return (
    <div className="col-1 h-[440px] justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="26:852">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="aspect-[1440/1723] relative shrink-0 w-full" data-name="Cart - Desktop" data-node-id="39:316">
            <img alt="Ormonde Jayne cart page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCartDesktop} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentMobile6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(5,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="20:538">
      <Frame1Mobile />
      <Frame7Mobile />
      <Frame5Mobile />
      <Frame8Mobile />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="26:1032">
        <h3 className="block leading-[1.2]">Designing all key pages in desktop and mobile, with clear responsive behaviour</h3>
      </div>
    </div>
  );
}

function Frame1Mobile1() {
  return (
    <div className="bg-[#e0e0e0] col-1 justify-self-stretch relative row-2 self-start shrink-0" data-node-id="27:1069">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] p-[16px] relative size-full">
          <div className="aspect-[4096/3337] col-[1/span_4] justify-self-stretch relative row-1 shrink-0" data-name="Header, Footer, Navigation Components 1" data-node-id="41:342">
            <img alt="Ormonde Jayne header, footer and navigation components" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeaderFooterNavigationComponents1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Mobile1() {
  return (
    <div className="col-1 justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="27:1078">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="aspect-[1874/2688] relative shrink-0 w-full" data-name="Button and Card Components" data-node-id="41:336">
            <img alt="Ormonde Jayne button and product card components" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgButtonAndCardComponents} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentMobile7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="27:1068">
      <Frame1Mobile1 />
      <Frame8Mobile1 />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="27:1080">
        <h3 className="block leading-[1.2]">Creating a reusable component library for consistent implementation</h3>
      </div>
    </div>
  );
}

function Frame1Mobile2() {
  return (
    <div className="bg-[#e0e0e0] col-1 justify-self-stretch relative row-2 self-start shrink-0" data-node-id="27:1163">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] p-[16px] relative size-full">
          <div className="aspect-[2160/1758] col-1 justify-self-stretch relative row-2 shrink-0" data-name="Logo" data-node-id="44:362">
            <img alt="Ormonde Jayne logo on light and dark backgrounds" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogo} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[2160/1506] col-1 justify-self-stretch relative row-1 shrink-0" data-name="Colour Palette" data-node-id="44:353">
            <img alt="Ormonde Jayne digital colour palette" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgColourPalette} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[2160/3402] col-1 justify-self-stretch relative row-3 shrink-0" data-name="Typography" data-node-id="44:350">
            <img alt="Ormonde Jayne digital typography styles" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTypography} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentMobile8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="27:1162">
      <Frame1Mobile2 />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="27:1169">
        <h3 className="block leading-[1.2]">Expanding the brand guidelines into a digital-first style guide</h3>
      </div>
    </div>
  );
}

function Frame1Mobile3() {
  return (
    <div className="bg-[#e0e0e0] col-1 justify-self-stretch relative row-2 self-start shrink-0" data-node-id="27:1233">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] p-[16px] relative size-full">
          <div className="aspect-[1440/920] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Engraving & Gift Modal - Desktop" data-node-id="44:373">
            <img alt="Ormonde Jayne engraving and gift wrapping modal, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgEngravingGiftModalDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[390/1500] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Engraving & Gift Modal - Mobile" data-node-id="44:383">
            <img alt="Ormonde Jayne engraving and gift wrapping modal, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgEngravingGiftModalMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Mobile2() {
  return (
    <div className="col-1 justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="27:1237">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="aspect-[1440/920] relative shrink-0 w-full" data-name="Book Modal - Desktop-1" data-node-id="44:388">
            <img alt="Ormonde Jayne appointment booking modal with calendar, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBookModalDesktop1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentMobile9() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="27:1232">
      <Frame1Mobile3 />
      <Frame8Mobile2 />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="27:1239">
        <h3 className="block leading-[1.2]">Designing new ecommerce features with a strong focus on clarity and conversion</h3>
      </div>
    </div>
  );
}

function WhatIDidSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="What I did section" id="what-i-did" tabIndex={-1} data-node-id="20:439">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile5 />
          <ContentMobile6 />
          <ContentMobile7 />
          <ContentMobile8 />
          <ContentMobile9 />
        </div>
      </div>
    </section>
  );
}

function Row1Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="28:1432">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="28:1433">
        <p className="leading-[1.2]">{`Unified Gifting & Engraving Flow`}</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1434">
        <p className="leading-[1.2]">I redesigned gifting and engraving into a single modal experience where users can select both services together, see a visual preview of the engraving, and edit their choices easily from both the product page and the cart. This simplification led to a significant increase in uptake of both services.</p>
      </div>
    </div>
  );
}

function Row2Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 2" data-node-id="28:1435">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="28:1436">
        <p className="leading-[1.2]">Educating Without Overwhelming</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1437">
        <p className="leading-[1.2]">I introduced clear, scannable product information including strength and longevity indicators, as well as ingredient-led storytelling integrated into the layout, helping users understand the value of the products without compromising the premium feel.</p>
      </div>
    </div>
  );
}

function Row3Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 3" data-node-id="28:1438">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="28:1439">
        <p className="leading-[1.2]">A More Confident Visual Language</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1440">
        <p className="leading-[1.2]">Through typography, spacing, and layout, I created a more editorial and luxury feel. Custom components were designed to be reusable across the website, email campaigns, and marketing assets.</p>
      </div>
    </div>
  );
}

function ExamplesMobile() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[40px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="28:1431">
      <Row1Mobile />
      <Row2Mobile />
      <Row3Mobile />
    </div>
  );
}

function ContentMobile10() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="28:1291">
      <div className="col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="28:1292">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">04</span>
          <span className="leading-[1.1]">{` Key Design Decisions`}</span>
        </h2>
      </div>
      <ExamplesMobile />
    </div>
  );
}

function KeySectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Key section" id="design-approach" tabIndex={-1} data-node-id="28:1290">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile10 />
        </div>
      </div>
    </section>
  );
}

function Row1Mobile1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="28:1584">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1586">
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">{`A more premium and distinctive ecommerce experience `}</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">{`Improved clarity and trust through educational content `}</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">{`Increased adoption of gifting and engraving services `}</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">A scalable UI system supporting future growth</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ExamplesMobile1() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="28:1583">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="28:1724">
        <h3 className="block leading-[1.2]">Outcome</h3>
      </div>
      <Row1Mobile1 />
    </div>
  );
}

function ExamplesMobile2() {
  return (
    <div className="[word-break:break-word] col-1 content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch leading-[0] relative row-3 self-start shrink-0" data-name="Examples" data-node-id="28:1751">
      <div className="flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="28:1752">
        <h3 className="block leading-[1.2]">Reflection</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1755">
        <p className="leading-[1.2]">This project highlighted the importance of translating strong offline branding into digital experiences and showed how thoughtful UI decisions in high-intent ecommerce moments can directly impact commercial performance.</p>
      </div>
    </div>
  );
}

function ContentMobile11() {
  return (
    <div className="gap-x-[32px] gap-y-[64px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="28:1581">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="28:1582">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">05</span>
          <span className="leading-[1.1]">{` Outcome`}</span>
        </h2>
      </div>
      <ExamplesMobile1 />
      <ExamplesMobile2 />
    </div>
  );
}

function OutcomeSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Outcome section" id="outcome" tabIndex={-1} data-node-id="28:1580">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile11 />
        </div>
      </div>
    </section>
  );
}

function LegalMobile() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Legal" data-node-id="I12:1073;35:2098">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I12:1073;35:2100">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:1073;35:2100;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:1073;35:2100;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I12:1073;35:2102">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:1073;35:2102;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:1073;35:2102;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextMobile() {
  return (
    <div className="content-stretch cursor-pointer flex flex-col gap-[32px] items-end justify-end relative shrink-0 w-full" data-name="Text" data-node-id="I12:1073;35:2097">
      <LegalMobile />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I12:1073;35:2104">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:1073;35:2104;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:1073;35:2104;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentMobile12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I12:1073;1:227">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col justify-end size-full">
        <div className="content-stretch flex flex-col items-start justify-end pb-[20px] pt-[40px] px-[16px] relative size-full">
          <TextMobile />
        </div>
      </div>
    </div>
  );
}

function MainMobile() {
  return (
    <main className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" tabIndex={-1} data-name="Main" id="top" data-node-id="12:766">
      <HeroSectionMobile />
      <IntroSectionMobile />
      <TableOfContentsMobile />
      <OverviewSectionMobile />
      <TheChallengeSectionMobile />
      <WhatIDidSectionMobile />
      <KeySectionMobile />
      <OutcomeSectionMobile />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="12:1073">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentMobile12 />
        </div>
      </footer>
    </main>
  );
}

function MobileMobile() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-12_763" data-height="8560.3330078125" data-name="Mobile" data-node-id="12:763" data-width="375">
      <MobileNavMobile />
      <MainMobile />
    </div>
  );
}

function RiLinkedinBoxFillTablet() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="I12:762;35:2157">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="ri:linkedin-box-fill">
          <path d="M15.28 15.2825H13.0592V11.8017C13.0592 10.9717 13.0425 9.90333 11.9008 9.90333C10.7433 9.90333 10.5667 10.8067 10.5667 11.7408V15.2825H8.345V8.125H10.4783V9.1H10.5075C10.8058 8.53833 11.5308 7.94417 12.6142 7.94417C14.8642 7.94417 15.2808 9.42583 15.2808 11.3542L15.28 15.2825ZM5.83667 7.14583C5.66713 7.14605 5.49922 7.11281 5.34255 7.04801C5.18589 6.9832 5.04356 6.88812 4.92371 6.7682C4.80387 6.64828 4.70888 6.50588 4.64418 6.34918C4.57947 6.19247 4.54634 6.02454 4.54667 5.855C4.54683 5.59986 4.62265 5.3505 4.76453 5.13846C4.90642 4.92641 5.108 4.76119 5.34377 4.66371C5.57955 4.56623 5.83895 4.54085 6.08915 4.59078C6.33935 4.64072 6.56913 4.76373 6.74942 4.94426C6.92972 5.12478 7.05243 5.35472 7.10204 5.60498C7.15166 5.85525 7.12594 6.11461 7.02815 6.35026C6.93036 6.58592 6.76489 6.78728 6.55266 6.92889C6.34043 7.0705 6.09097 7.146 5.83583 7.14583M6.94917 15.2825H4.7225V8.125H6.95L6.94917 15.2825ZM16.3917 2.5H3.60833C2.995 2.5 2.5 2.98333 2.5 3.58083V16.4192C2.5 17.0167 2.995 17.5 3.60667 17.5H16.3892C17 17.5 17.5 17.0167 17.5 16.4192V3.58083C17.5 2.98417 17 2.5 16.3883 2.5H16.3917Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function GoToLinkedInTablet() {
  return (
    <a className="content-stretch cursor-pointer flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Go to LinkedIn" data-node-id="I12:762;35:2156">
      <RiLinkedinBoxFillTablet />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="I12:762;35:2159">
        <p className="leading-[1.2] text-[13px] tracking-[-0.26px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineTablet() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="I12:762;35:2161">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="mdi:email-arrow-right-outline">
          <path d="M10.8333 15.8333C10.8333 15.55 10.8667 15.275 10.9083 15H3.33333V6.66667L10 10.8333L16.6667 6.66667V10.9083C17.2667 11.0083 17.825 11.2167 18.3333 11.5083V5C18.3333 4.08333 17.5833 3.33333 16.6667 3.33333H3.33333C2.41667 3.33333 1.66667 4.08333 1.66667 5V15C1.66667 15.9167 2.41667 16.6667 3.33333 16.6667H10.9083C10.8667 16.3917 10.8333 16.1167 10.8333 15.8333ZM16.6667 5L10 9.16667L3.33333 5H16.6667ZM16.6667 18.3333V16.6667H13.3333V15H16.6667V13.3333L19.1667 15.8333L16.6667 18.3333Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SendEmailTablet() {
  return (
    <a className="content-stretch cursor-pointer flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Send Email" data-node-id="I12:762;35:2160">
      <MdiEmailArrowRightOutlineTablet />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="I12:762;35:2163">
        <p className="leading-[1.2] text-[13px] tracking-[-0.26px]">Email</p>
      </div>
    </a>
  );
}

function TopLinksTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center justify-end min-w-px relative" data-name="Top links" data-node-id="I12:762;1:253">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.26px] whitespace-nowrap" data-node-id="I12:762;35:2154">
        <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid leading-[1.2] text-[13px] tracking-[-0.26px] underline" href="https://drive.google.com/file/d/1gxKf3G2r5M1Ht1gj73WjIMpVmp8fsC3L/view?usp=sharing" target="_blank" rel="noopener noreferrer">
          Download my CV
        <span className="sr-only"> (opens in new tab)</span></a>
      </div>
      <GoToLinkedInTablet />
      <SendEmailTablet />
    </div>
  );
}

function LogoTablet() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-end py-[14px] relative shrink-0 w-full" data-name="Logo" data-node-id="I12:762;1:251">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="I12:762;35:2141">
        <p className="leading-[20px]">Mark Kovacs Design</p>
      </div>
      <TopLinksTablet />
    </div>
  );
}

function LabelsTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[32px] items-center relative shrink-0 w-full" data-name="Labels" data-node-id="I12:762;1:257">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I12:762;90:467">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:762;90:467;1:316">
            <p className="leading-[1.2]">Intro</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:762;90:467;1:317">
            <p className="leading-[1.2]">01</p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I12:762;90:480">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:762;90:480;1:316">
            <p className="leading-[1.2]">About</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:762;90:480;1:317">
            <p className="leading-[1.2]">02</p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I12:762;90:481">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:762;90:481;1:316">
            <p className="leading-[1.2]">Work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:762;90:481;1:317">
            <p className="leading-[1.2]">03</p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I12:762;90:482">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:762;90:482;1:316">
            <p className="leading-[1.2]">Contact</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:762;90:482;1:317">
            <p className="leading-[1.2]">04</p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentsTablet() {
  return (
    <div className="content-stretch flex flex-col items-start py-[14px] relative shrink-0 w-full" data-name="Contents" data-node-id="I12:762;1:256">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <LabelsTablet />
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Content" data-node-id="I12:762;1:250">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start px-[32px] relative size-full">
          <LogoTablet />
          <ContentsTablet />
        </div>
      </div>
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function NavigationTablet() {
  return (
    <nav aria-label="Main navigation" className="bg-white fixed left-0 right-0 top-0 z-[9999]" data-name="Navigation" data-node-id="12:762">
      <div className="content-stretch flex items-start relative size-full">
        <ContentTablet />
      </div>
    </nav>
  );
}

function HeroSectionTablet() {
  return (
    <section className="block h-[540px] pointer-events-none relative shrink-0 w-full" data-name="Hero section" data-node-id="12:453">
      <img alt="Ormonde Jayne Website Hero" className="absolute inset-0 max-w-none object-cover size-full" src={imgHeroSection} fetchPriority="high" decoding="async" />
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0" />
    </section>
  );
}

function Frame13Tablet() {
  return (
    <div className="col-[6/span_3] content-stretch cursor-pointer flex flex-col gap-[12px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="26:962">
      <a className="relative shrink-0" data-name="Link" href="#overview" data-node-id="26:932">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I26:932;1:316">
            <p className="leading-[1.2]">About project</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I26:932;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.ormondejayne.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="26:945">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I26:945;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I26:945;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function ContentTablet1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="12:456">
      <div className="[word-break:break-word] col-[1/span_5] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="12:457">
        <h1 className="block leading-[1.1]">Ormonde Jayne</h1>
      </div>
      <Frame13Tablet />
    </div>
  );
}

function IntroSectionTablet() {
  return (
    <section className="relative shrink-0 w-full" data-name="Intro section" data-node-id="12:455">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet1 />
        </div>
      </div>
    </section>
  );
}

function ListTablet() {
  return (
    <ol className="col-[5/span_4] content-stretch flex flex-col gap-[10px] items-start justify-self-stretch overflow-clip relative row-1 self-start shrink-0" data-name="List" data-node-id="20:301">
      <ContentsLink nodeId="50:431" className="block cursor-pointer size-full" number="01" />
      <ContentsLink nodeId="50:487" className="block cursor-pointer size-full" linkTitle="The Challenge" number="02" />
      <ContentsLink nodeId="50:442" className="block cursor-pointer size-full" linkTitle="What I did" number="03" />
      <ContentsLink nodeId="50:453" className="block cursor-pointer size-full" linkTitle="Key Design Decisions" number="04" />
      <ContentsLink nodeId="50:464" className="block cursor-pointer size-full" linkTitle="Outcome & Reflection" number="05" />
    </ol>
  );
}

function ContentTablet2() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="20:272">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[26px] text-black tracking-[-0.52px]" data-node-id="20:286">
        <h2 className="block leading-[1.2]">Contents</h2>
      </div>
      <ListTablet />
    </div>
  );
}

function TableOfContentsTablet() {
  return (
    <section aria-label="Table of contents" className="relative shrink-0 w-full" data-name="Table of contents" data-node-id="12:459">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet2 />
        </div>
      </div>
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
    </section>
  );
}

function BlockTablet() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="18:4582">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="18:4584">
        <h3 className="block leading-[1.2]">Luxury Ecommerce Website Redesign</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full whitespace-pre-wrap" data-node-id="18:4585">
        <p className="leading-[1.2] mb-0">{`Client: Ormonde Jayne, London-based niche perfume house `}</p>
        <p className="leading-[1.2] mb-0">{`Industry: Luxury ecommerce `}</p>
        <p className="leading-[1.2] mb-0">{`Market: Global (primarily UK) `}</p>
        <p className="leading-[1.2] mb-0">{`Platform: Shopify `}</p>
        <p className="leading-[1.2]">Role: UI Designer</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="18:4583">
        <p className="leading-[1.2] mb-0">{`Ormonde Jayne is a London-based niche perfume house with a strong, established brand. The existing website, however, didn’t fully reflect the premium quality of the products or communicate what makes the fragrances unique. `}</p>
        <p className="leading-[1.2]">
          <br aria-hidden />
          My task was to redesign the ecommerce experience to feel more modern, confident, and distinctly niche, while improving usability and supporting conversion.
        </p>
      </div>
    </div>
  );
}

function ContentTablet3() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="18:4579">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="18:4581">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">01</span>
          <span className="leading-[1.1]">{` Overview`}</span>
        </h2>
      </div>
      <BlockTablet />
    </div>
  );
}

function OverviewSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Overview section" id="overview" tabIndex={-1} data-node-id="18:4578">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet3 />
        </div>
      </div>
    </section>
  );
}

function BlockTablet1() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="20:354">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="20:394">
        <p className="mb-0">
          <span className="leading-[1.2] text-black">The website</span>
          <span className="leading-[1.2]">{` felt visually bland compared to the strength of the brand.`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Brand guidelines</span>
          <span className="leading-[1.2]">{` were mainly created for offline use and needed digital interpretation.`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Key services</span>
          <span className="leading-[1.2]">{` like gifting and engraving were split across separate user journeys.`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p>
          <span className="leading-[1.2] text-black">Product information</span>
          <span className="leading-[1.2]">{` around ingredients, strength, and longevity wasn’t easy to understand for new customers`}</span>
        </p>
      </div>
    </div>
  );
}

function ContentTablet4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="20:352">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="20:353">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">02</span>
          <span className="leading-[1.1]">{` The Challenge`}</span>
        </h2>
      </div>
      <BlockTablet1 />
    </div>
  );
}

function TheChallengeSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="The Challenge section" id="the-challenge" tabIndex={-1} data-node-id="20:351">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet4 />
        </div>
      </div>
    </section>
  );
}

function BlockTablet2() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="20:437">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="20:491">
        <p className="leading-[1.2]">As the UI designer on the project, I was responsible for:</p>
      </div>
    </div>
  );
}

function ContentTablet5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="20:435">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="20:436">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">03</span>
          <span className="leading-[1.1]">{` What I did`}</span>
        </h2>
      </div>
      <BlockTablet2 />
    </div>
  );
}

function Frame1Tablet() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="20:532">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[1013/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Landing Page - Desktop" data-node-id="26:822">
            <img alt="Ormonde Jayne homepage design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingPageDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[286/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Landing Page - Mobile" data-node-id="26:866">
            <img alt="Ormonde Jayne homepage design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingPageMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Tablet() {
  return (
    <div className="col-[6/span_3] justify-self-stretch relative row-2 self-stretch shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="26:850">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[1440/1723] relative shrink-0 w-full" data-name="Cart - Desktop" data-node-id="39:315">
            <img alt="Ormonde Jayne cart page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCartDesktop} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5Tablet() {
  return (
    <div className="col-[1/span_2] h-[440px] justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="20:536">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[390/2981] relative shrink-0 w-full" data-name="Collection Page - Mobile" data-node-id="39:289">
            <img alt="Ormonde Jayne collection page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCollectionPageMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7Tablet() {
  return (
    <div className="bg-[#e0e0e0] col-[3/span_6] h-[440px] justify-self-stretch relative row-3 self-start shrink-0" data-node-id="26:838">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[540/1810] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="PDP - Desktop" data-node-id="39:279">
            <img alt="Ormonde Jayne product page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPdpDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[286/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Landing Page - Mobile" data-node-id="26:840">
            <img alt="Ormonde Jayne product page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingPageMobile1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="20:531">
      <Frame1Tablet />
      <Frame8Tablet />
      <Frame5Tablet />
      <Frame7Tablet />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="26:885">
        <h3 className="block leading-[1.2]">Designing all key pages in desktop and mobile, with clear responsive behaviour</h3>
      </div>
    </div>
  );
}

function Frame1Tablet1() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="27:1053">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[4096/3337] col-[1/span_4] justify-self-stretch relative row-1 shrink-0" data-name="Header, Footer, Navigation Components 1" data-node-id="41:341">
            <img alt="Ormonde Jayne header, footer and navigation components" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeaderFooterNavigationComponents1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Tablet1() {
  return (
    <div className="col-[6/span_3] justify-self-stretch relative row-2 self-stretch shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="27:1057">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[1874/2688] relative shrink-0 w-full" data-name="Button and Card Components" data-node-id="41:335">
            <img alt="Ormonde Jayne button and product card components" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgButtonAndCardComponents} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="27:1052">
      <Frame1Tablet1 />
      <Frame8Tablet1 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="27:1064">
        <h3 className="block leading-[1.2]">Creating a reusable component library for consistent implementation</h3>
      </div>
    </div>
  );
}

function Frame1Tablet2() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_8] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="27:1152">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] p-[32px] relative size-full">
          <div className="aspect-[2160/1506] col-1 justify-self-stretch relative row-1 shrink-0" data-name="Colour Palette" data-node-id="44:352">
            <img alt="Ormonde Jayne digital colour palette" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgColourPalette} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[2160/1758] col-1 justify-self-stretch relative row-2 shrink-0" data-name="Logo" data-node-id="44:361">
            <img alt="Ormonde Jayne logo on light and dark backgrounds" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogo} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[2160/3402] col-2 justify-self-stretch relative row-[1/span_2] shrink-0" data-name="Typography" data-node-id="44:349">
            <img alt="Ormonde Jayne digital typography styles" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTypography} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="27:1151">
      <Frame1Tablet2 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="27:1158">
        <h3 className="block leading-[1.2]">Expanding the brand guidelines into a digital-first style guide</h3>
      </div>
    </div>
  );
}

function Frame1Tablet3() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="27:1222">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[1440/920] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Engraving & Gift Modal - Desktop" data-node-id="44:372">
            <img alt="Ormonde Jayne engraving and gift wrapping modal, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgEngravingGiftModalDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[390/1500] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Engraving & Gift Modal - Mobile" data-node-id="44:382">
            <img alt="Ormonde Jayne engraving and gift wrapping modal, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgEngravingGiftModalMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Tablet2() {
  return (
    <div className="col-[6/span_3] justify-self-stretch relative row-2 self-stretch shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="27:1226">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[1440/920] relative shrink-0 w-full" data-name="Book Modal - Desktop-1" data-node-id="44:387">
            <img alt="Ormonde Jayne appointment booking modal with calendar, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBookModalDesktop1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet9() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="27:1221">
      <Frame1Tablet3 />
      <Frame8Tablet2 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="27:1228">
        <h3 className="block leading-[1.2]">Designing new ecommerce features with a strong focus on clarity and conversion</h3>
      </div>
    </div>
  );
}

function WhatIDidSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="What I did section" id="what-i-did" tabIndex={-1} data-node-id="20:434">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center pb-[80px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet5 />
          <ContentTablet6 />
          <ContentTablet7 />
          <ContentTablet8 />
          <ContentTablet9 />
        </div>
      </div>
    </section>
  );
}

function Row1Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="28:1422">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="28:1423">
        <p className="leading-[1.2]">{`Unified Gifting & Engraving Flow`}</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1424">
        <p className="leading-[1.2]">I redesigned gifting and engraving into a single modal experience where users can select both services together, see a visual preview of the engraving, and edit their choices easily from both the product page and the cart. This simplification led to a significant increase in uptake of both services.</p>
      </div>
    </div>
  );
}

function Row2Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 2" data-node-id="28:1425">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="28:1426">
        <p className="leading-[1.2]">Educating Without Overwhelming</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1427">
        <p className="leading-[1.2]">I introduced clear, scannable product information including strength and longevity indicators, as well as ingredient-led storytelling integrated into the layout, helping users understand the value of the products without compromising the premium feel.</p>
      </div>
    </div>
  );
}

function Row3Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 3" data-node-id="28:1428">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="28:1429">
        <p className="leading-[1.2]">A More Confident Visual Language</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1430">
        <p className="leading-[1.2]">Through typography, spacing, and layout, I created a more editorial and luxury feel. Custom components were designed to be reusable across the website, email campaigns, and marketing assets.</p>
      </div>
    </div>
  );
}

function ExamplesTablet() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[40px] items-start justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Examples" data-node-id="28:1421">
      <Row1Tablet />
      <Row2Tablet />
      <Row3Tablet />
    </div>
  );
}

function ContentTablet10() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="28:1286">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="28:1287">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">04</span>
          <span className="leading-[1.1]">{` Key Design Decisions`}</span>
        </h2>
      </div>
      <ExamplesTablet />
    </div>
  );
}

function KeySectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Key section" id="design-approach" tabIndex={-1} data-node-id="28:1285">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet10 />
        </div>
      </div>
    </section>
  );
}

function Row1Tablet1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="28:1571">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1573">
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">{`A more premium and distinctive ecommerce experience `}</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">{`Improved clarity and trust through educational content `}</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">{`Increased adoption of gifting and engraving services `}</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">A scalable UI system supporting future growth</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ExamplesTablet1() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="28:1570">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="28:1723">
        <h3 className="block leading-[1.2]">Outcome</h3>
      </div>
      <Row1Tablet1 />
    </div>
  );
}

function ExamplesTablet2() {
  return (
    <div className="[word-break:break-word] col-[5/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch leading-[0] relative row-2 self-start shrink-0" data-name="Examples" data-node-id="28:1746">
      <div className="flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="28:1747">
        <h3 className="block leading-[1.2]">Reflection</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="28:1750">
        <p className="leading-[1.2]">This project highlighted the importance of translating strong offline branding into digital experiences and showed how thoughtful UI decisions in high-intent ecommerce moments can directly impact commercial performance.</p>
      </div>
    </div>
  );
}

function ContentTablet11() {
  return (
    <div className="gap-x-[32px] gap-y-[64px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="28:1568">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="28:1569">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">05</span>
          <span className="leading-[1.1]">{` Outcome`}</span>
        </h2>
      </div>
      <ExamplesTablet1 />
      <ExamplesTablet2 />
    </div>
  );
}

function OutcomeSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Outcome section" id="outcome" tabIndex={-1} data-node-id="28:1567">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet11 />
        </div>
      </div>
    </section>
  );
}

function LegalTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center min-w-px relative" data-name="Legal" data-node-id="I12:761;35:2054">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I12:761;35:2056">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:761;35:2056;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:761;35:2056;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I12:761;35:2058">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:761;35:2058;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:761;35:2058;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="I12:761;35:2053">
      <LegalTablet />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I12:761;35:2060">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I12:761;35:2060;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:761;35:2060;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentTablet12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I12:761;1:204">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col justify-end size-full">
        <div className="content-stretch flex flex-col items-start justify-end pb-[20px] pt-[40px] px-[32px] relative size-full">
          <TextTablet />
        </div>
      </div>
    </div>
  );
}

function MainTablet() {
  return (
    <main className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" tabIndex={-1} data-name="Main" id="top" data-node-id="12:454">
      <HeroSectionTablet />
      <IntroSectionTablet />
      <TableOfContentsTablet />
      <OverviewSectionTablet />
      <TheChallengeSectionTablet />
      <WhatIDidSectionTablet />
      <KeySectionTablet />
      <OutcomeSectionTablet />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="12:761">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentTablet12 />
        </div>
      </footer>
    </main>
  );
}

function TabletTablet() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-12_451" data-height="6167" data-name="Tablet" data-node-id="12:451" data-width="800">
      <NavigationTablet />
      <MainTablet />
    </div>
  );
}

function LogoDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Logo" data-node-id="I12:140;1:236">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[32px] pr-[20px] py-[30px] relative size-full">
          <a className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black whitespace-nowrap" href="/" target="_self" data-node-id="I12:140;30:1772">
            <p className="cursor-pointer leading-[20px]">Mark Kovacs Design</p>
          </a>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function ListDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="List" data-node-id="I12:140;1:238">
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0 pointer-events-none" />
      <ol className="content-stretch flex flex-col gap-[12px] items-start pb-[30px] pl-[32px] pr-[20px] relative size-full">
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I12:140;1:239">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I12:140;1:239;1:316">
                <p className="leading-[1.2]">Intro</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:140;1:239;1:317">
                <p className="leading-[1.2]">01</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I12:140;1:240">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I12:140;1:240;1:316">
                <p className="leading-[1.2]">About</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:140;1:240;1:317">
                <p className="leading-[1.2]">02</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I12:140;1:241">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I12:140;1:241;1:316">
                <p className="leading-[1.2]">Work</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:140;1:241;1:317">
                <p className="leading-[1.2]">03</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I12:140;1:242">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I12:140;1:242;1:316">
                <p className="leading-[1.2]">Contact</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:140;1:242;1:317">
                <p className="leading-[1.2]">04</p>
              </div>
            </div>
          </a>
        </li>
      </ol>
    </div>
  );
}

function RiLinkedinBoxFillDesktop() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="I12:140;32:1858">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="ri:linkedin-box-fill">
          <path d="M15.28 15.2825H13.0592V11.8017C13.0592 10.9717 13.0425 9.90333 11.9008 9.90333C10.7433 9.90333 10.5667 10.8067 10.5667 11.7408V15.2825H8.345V8.125H10.4783V9.1H10.5075C10.8058 8.53833 11.5308 7.94417 12.6142 7.94417C14.8642 7.94417 15.2808 9.42583 15.2808 11.3542L15.28 15.2825ZM5.83667 7.14583C5.66713 7.14605 5.49922 7.11281 5.34255 7.04801C5.18589 6.9832 5.04356 6.88812 4.92371 6.7682C4.80387 6.64828 4.70888 6.50588 4.64418 6.34918C4.57947 6.19247 4.54634 6.02454 4.54667 5.855C4.54683 5.59986 4.62265 5.3505 4.76453 5.13846C4.90642 4.92641 5.108 4.76119 5.34377 4.66371C5.57955 4.56623 5.83895 4.54085 6.08915 4.59078C6.33935 4.64072 6.56913 4.76373 6.74942 4.94426C6.92972 5.12478 7.05243 5.35472 7.10204 5.60498C7.15166 5.85525 7.12594 6.11461 7.02815 6.35026C6.93036 6.58592 6.76489 6.78728 6.55266 6.92889C6.34043 7.0705 6.09097 7.146 5.83583 7.14583M6.94917 15.2825H4.7225V8.125H6.95L6.94917 15.2825ZM16.3917 2.5H3.60833C2.995 2.5 2.5 2.98333 2.5 3.58083V16.4192C2.5 17.0167 2.995 17.5 3.60667 17.5H16.3892C17 17.5 17.5 17.0167 17.5 16.4192V3.58083C17.5 2.98417 17 2.5 16.3883 2.5H16.3917Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function GoToLinkedInDesktop() {
  return (
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Go to LinkedIn" data-node-id="I12:140;32:1857">
      <RiLinkedinBoxFillDesktop />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="I12:140;32:1860">
        <p className="leading-[1.2] text-[15px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineDesktop() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="I12:140;32:1862">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="mdi:email-arrow-right-outline">
          <path d="M10.8333 15.8333C10.8333 15.55 10.8667 15.275 10.9083 15H3.33333V6.66667L10 10.8333L16.6667 6.66667V10.9083C17.2667 11.0083 17.825 11.2167 18.3333 11.5083V5C18.3333 4.08333 17.5833 3.33333 16.6667 3.33333H3.33333C2.41667 3.33333 1.66667 4.08333 1.66667 5V15C1.66667 15.9167 2.41667 16.6667 3.33333 16.6667H10.9083C10.8667 16.3917 10.8333 16.1167 10.8333 15.8333ZM16.6667 5L10 9.16667L3.33333 5H16.6667ZM16.6667 18.3333V16.6667H13.3333V15H16.6667V13.3333L19.1667 15.8333L16.6667 18.3333Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SendEmailDesktop() {
  return (
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Send Email" data-node-id="I12:140;32:1861">
      <MdiEmailArrowRightOutlineDesktop />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="I12:140;32:1864">
        <p className="leading-[1.2] text-[15px]">Email</p>
      </div>
    </a>
  );
}

function Frame18Desktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-node-id="I12:140;32:1856">
      <GoToLinkedInDesktop />
      <SendEmailDesktop />
    </div>
  );
}

function ContactDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Contact" data-node-id="I12:140;1:245">
      <div className="content-stretch flex flex-col gap-[24px] items-start pl-[32px] pr-[20px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I12:140;32:1897">
          <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid leading-[1.2] text-[15px] underline" href="https://drive.google.com/file/d/1gxKf3G2r5M1Ht1gj73WjIMpVmp8fsC3L/view?usp=sharing" target="_blank" rel="noopener noreferrer">
            Download my CV
          <span className="sr-only"> (opens in new tab)</span></a>
        </div>
        <Frame18Desktop />
      </div>
    </div>
  );
}

function NavigationDesktop() {
  return (
    <nav aria-label="Main navigation" className="bg-white shrink-0 sticky top-0 w-[250px]" data-name="Navigation" data-node-id="12:140">
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-[30px] relative size-full">
        <LogoDesktop />
        <ListDesktop />
        <ContactDesktop />
      </div>
    </nav>
  );
}

function HeroSectionDesktop() {
  return (
    <section className="block h-[540px] pointer-events-none relative shrink-0 w-full" data-name="Hero section" data-node-id="12:142">
      <img alt="Ormonde Jayne Website Hero" className="absolute inset-0 max-w-none object-cover size-full" src={imgHeroSection} fetchPriority="high" decoding="async" />
      <div aria-hidden className="absolute border-[#0000001a] border-b border-l border-solid inset-0" />
    </section>
  );
}

function Frame13Desktop() {
  return (
    <div className="col-[7/span_2] content-stretch cursor-pointer flex flex-col gap-[12px] items-start justify-center justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="26:960">
      <a className="relative shrink-0" data-name="Link" href="#overview" data-node-id="26:931">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I26:931;1:316">
            <p className="leading-[1.2]">About project</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I26:931;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.ormondejayne.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="26:947">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I26:947;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I26:947;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function ContentDesktop() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="12:145">
      <div className="[word-break:break-word] col-[1/span_5] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="12:146">
        <h1 className="block leading-[1.1]">Ormonde Jayne</h1>
      </div>
      <Frame13Desktop />
    </div>
  );
}

function IntroSectionDesktop() {
  return (
    <section className="relative shrink-0 w-full" data-name="Intro section" data-node-id="12:144">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop />
        </div>
      </div>
    </section>
  );
}

function ListDesktop1() {
  return (
    <ol className="col-[5/span_4] content-stretch flex flex-col gap-[10px] items-start justify-self-stretch overflow-clip relative row-1 self-start shrink-0" data-name="List" data-node-id="20:288">
      <ContentsLink nodeId="50:430" className="block cursor-pointer size-full" number="01" />
      <ContentsLink nodeId="50:486" className="block cursor-pointer size-full" linkTitle="The Challenge" number="02" />
      <ContentsLink nodeId="50:441" className="block cursor-pointer size-full" linkTitle="What I did" number="03" />
      <ContentsLink nodeId="50:452" className="block cursor-pointer size-full" linkTitle="Key Design Decisions" number="04" />
      <ContentsLink nodeId="50:463" className="block cursor-pointer size-full" linkTitle="Outcome & Reflection" number="05" />
    </ol>
  );
}

function ContentDesktop1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="20:270">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[30px] text-black tracking-[-0.6px]" data-node-id="20:282">
        <h2 className="block leading-[1.2]">Contents</h2>
      </div>
      <ListDesktop1 />
    </div>
  );
}

function TableOfContentsDesktop() {
  return (
    <section aria-label="Table of contents" className="relative shrink-0 w-full" data-name="Table of contents" data-node-id="12:148">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop1 />
        </div>
      </div>
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
    </section>
  );
}

function BlockDesktop() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[24px] items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="18:4574">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="18:4575">
        <h3 className="block leading-[1.2]">Luxury Ecommerce Website Redesign</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full whitespace-pre-wrap" data-node-id="18:4576">
        <p className="leading-[1.2] mb-0">{`Client: Ormonde Jayne, London-based niche perfume house `}</p>
        <p className="leading-[1.2] mb-0">{`Industry: Luxury ecommerce `}</p>
        <p className="leading-[1.2] mb-0">{`Market: Global (primarily UK) `}</p>
        <p className="leading-[1.2] mb-0">{`Platform: Shopify `}</p>
        <p className="leading-[1.2]">Role: UI Designer</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full whitespace-pre-wrap" data-node-id="18:4577">
        <p className="leading-[1.2] mb-0">{`Ormonde Jayne is a London-based niche perfume house with a strong, established brand. The existing website, however, didn’t fully reflect the premium quality of the products or communicate what makes the fragrances unique. `}</p>
        <p className="leading-[1.2]">
          <br aria-hidden />
          My task was to redesign the ecommerce experience to feel more modern, confident, and distinctly niche, while improving usability and supporting conversion.
        </p>
      </div>
    </div>
  );
}

function ContentDesktop2() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="18:4571">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="18:4573">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">01</span>
          <span className="leading-[1.1]">{` Overview`}</span>
        </h2>
      </div>
      <BlockDesktop />
    </div>
  );
}

function OverviewSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Overview section" id="overview" tabIndex={-1} data-node-id="18:4570">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop2 />
        </div>
      </div>
    </section>
  );
}

function BlockDesktop1() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="20:347">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full whitespace-pre-wrap" data-node-id="20:393">
        <p className="mb-0">
          <span className="leading-[1.2] text-black">The website</span>
          <span className="leading-[1.2]">{` felt visually bland compared to the strength of the brand.`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Brand guidelines</span>
          <span className="leading-[1.2]">{` were mainly created for offline use and needed digital interpretation.`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Key services</span>
          <span className="leading-[1.2]">{` like gifting and engraving were split across separate user journeys.`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p>
          <span className="leading-[1.2] text-black">Product information</span>
          <span className="leading-[1.2]">{` around ingredients, strength, and longevity wasn’t easy to understand for new customers`}</span>
        </p>
      </div>
    </div>
  );
}

function ContentDesktop3() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="20:345">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="20:346">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">02</span>
          <span className="leading-[1.1]">{` The Challenge`}</span>
        </h2>
      </div>
      <BlockDesktop1 />
    </div>
  );
}

function TheChallengeSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="The Challenge section" id="the-challenge" tabIndex={-1} data-node-id="20:344">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop3 />
        </div>
      </div>
    </section>
  );
}

function BlockDesktop2() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="20:432">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="20:490">
        <p className="leading-[1.2]">As the UI designer on the project, I was responsible for:</p>
      </div>
    </div>
  );
}

function ContentDesktop4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="20:430">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="20:431">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">03</span>
          <span className="leading-[1.1]">{` What I did`}</span>
        </h2>
      </div>
      <BlockDesktop2 />
    </div>
  );
}

function Frame1Desktop() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="20:525">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[1013/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Landing Page - Desktop" data-node-id="26:821">
            <img alt="Ormonde Jayne homepage design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingPageDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[286/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Landing Page - Mobile" data-node-id="26:812">
            <img alt="Ormonde Jayne homepage design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingPageMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5Desktop() {
  return (
    <div className="col-[1/span_2] h-[480px] justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="20:529">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[390/2981] relative shrink-0 w-full" data-name="Collection Page - Mobile" data-node-id="39:286">
            <img alt="Ormonde Jayne collection page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCollectionPageMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7Desktop() {
  return (
    <div className="bg-[#e0e0e0] col-[3/span_6] h-[480px] justify-self-stretch relative row-3 self-start shrink-0" data-node-id="26:830">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[540/1810] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="PDP - Desktop" data-node-id="39:276">
            <img alt="Ormonde Jayne product page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPdpDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[286/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Landing Page - Mobile" data-node-id="26:832">
            <img alt="Ormonde Jayne product page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingPageMobile1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Desktop() {
  return (
    <div className="col-[6/span_3] justify-self-stretch relative row-2 self-stretch shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="26:844">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[1440/1723] relative shrink-0 w-full" data-name="Cart - Desktop" data-node-id="39:314">
            <img alt="Ormonde Jayne cart page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCartDesktop} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="20:524">
      <Frame1Desktop />
      <Frame5Desktop />
      <Frame7Desktop />
      <Frame8Desktop />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="26:884">
        <h3 className="block leading-[1.2]">Designing all key pages in desktop and mobile, with clear responsive behaviour</h3>
      </div>
    </div>
  );
}

function Frame1Desktop1() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="27:1038">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[4096/3337] col-[1/span_4] justify-self-stretch relative row-1 shrink-0" data-name="Header, Footer, Navigation Components 1" data-node-id="41:338">
            <img alt="Ormonde Jayne header, footer and navigation components" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeaderFooterNavigationComponents1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Desktop1() {
  return (
    <div className="col-[6/span_3] justify-self-stretch relative row-2 self-stretch shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="27:1047">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[1874/2688] relative shrink-0 w-full" data-name="Button and Card Components" data-node-id="41:332">
            <img alt="Ormonde Jayne button and product card components" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgButtonAndCardComponents} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="27:1037">
      <Frame1Desktop1 />
      <Frame8Desktop1 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="27:1049">
        <h3 className="block leading-[1.2]">Creating a reusable component library for consistent implementation</h3>
      </div>
    </div>
  );
}

function Frame1Desktop2() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_8] h-[928px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="27:1142">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[2160/3402] col-2 justify-self-stretch relative row-1 shrink-0" data-name="Typography" data-node-id="44:346">
            <img alt="Ormonde Jayne digital typography styles" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTypography} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[2160/1506] col-1 justify-self-stretch relative row-1 shrink-0" data-name="Colour Palette" data-node-id="44:351">
            <img alt="Ormonde Jayne digital colour palette" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgColourPalette} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[2160/1758] col-1 justify-self-stretch relative row-2 shrink-0" data-name="Logo" data-node-id="44:360">
            <img alt="Ormonde Jayne logo on light and dark backgrounds" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogo} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="27:1141">
      <Frame1Desktop2 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="27:1148">
        <h3 className="block leading-[1.2]">Expanding the brand guidelines into a digital-first style guide</h3>
      </div>
    </div>
  );
}

function Frame1Desktop3() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="27:1212">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[1440/920] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Engraving & Gift Modal - Desktop" data-node-id="44:369">
            <img alt="Ormonde Jayne engraving and gift wrapping modal, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgEngravingGiftModalDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[390/1500] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Engraving & Gift Modal - Mobile" data-node-id="44:379">
            <img alt="Ormonde Jayne engraving and gift wrapping modal, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgEngravingGiftModalMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Desktop2() {
  return (
    <div className="col-[6/span_3] justify-self-stretch relative row-2 self-stretch shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="27:1216">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[1440/920] relative shrink-0 w-full" data-name="Book Modal - Desktop-1" data-node-id="44:384">
            <img alt="Ormonde Jayne appointment booking modal with calendar, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBookModalDesktop1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="27:1211">
      <Frame1Desktop3 />
      <Frame8Desktop2 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="27:1218">
        <h3 className="block leading-[1.2]">Designing new ecommerce features with a strong focus on clarity and conversion</h3>
      </div>
    </div>
  );
}

function WhatIDidSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="What I did section" id="what-i-did" tabIndex={-1} data-node-id="20:429">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop4 />
          <ContentDesktop5 />
          <ContentDesktop6 />
          <ContentDesktop7 />
          <ContentDesktop8 />
        </div>
      </div>
    </section>
  );
}

function Row1Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="28:1400">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="28:1401">
        <p className="leading-[1.2]">{`Unified Gifting & Engraving Flow`}</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="28:1402">
        <p className="leading-[1.2]">I redesigned gifting and engraving into a single modal experience where users can select both services together, see a visual preview of the engraving, and edit their choices easily from both the product page and the cart. This simplification led to a significant increase in uptake of both services.</p>
      </div>
    </div>
  );
}

function Row2Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 2" data-node-id="28:1403">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="28:1404">
        <p className="leading-[1.2]">Educating Without Overwhelming</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="28:1405">
        <p className="leading-[1.2]">I introduced clear, scannable product information including strength and longevity indicators, as well as ingredient-led storytelling integrated into the layout, helping users understand the value of the products without compromising the premium feel.</p>
      </div>
    </div>
  );
}

function Row3Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 3" data-node-id="28:1406">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="28:1407">
        <p className="leading-[1.2]">A More Confident Visual Language</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="28:1408">
        <p className="leading-[1.2]">Through typography, spacing, and layout, I created a more editorial and luxury feel. Custom components were designed to be reusable across the website, email campaigns, and marketing assets.</p>
      </div>
    </div>
  );
}

function ExamplesDesktop() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[40px] items-start justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Examples" data-node-id="28:1399">
      <Row1Desktop />
      <Row2Desktop />
      <Row3Desktop />
    </div>
  );
}

function ContentDesktop9() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="28:1281">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="28:1282">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">04</span>
          <span className="leading-[1.1]">{` Key Design Decisions`}</span>
        </h2>
      </div>
      <ExamplesDesktop />
    </div>
  );
}

function KeySectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Key section" id="design-approach" tabIndex={-1} data-node-id="28:1280">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop9 />
        </div>
      </div>
    </section>
  );
}

function Row1Desktop1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="28:1558">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="28:1560">
        <ul className="list-disc">
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">{`A more premium and distinctive ecommerce experience `}</span>
          </li>
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">{`Improved clarity and trust through educational content `}</span>
          </li>
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">{`Increased adoption of gifting and engraving services `}</span>
          </li>
          <li className="ms-[27px]">
            <span className="leading-[1.2]">A scalable UI system supporting future growth</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ExamplesDesktop1() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="28:1557">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="28:1722">
        <h3 className="block leading-[1.2]">Outcome</h3>
      </div>
      <Row1Desktop1 />
    </div>
  );
}

function ExamplesDesktop2() {
  return (
    <div className="[word-break:break-word] col-[5/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch leading-[0] relative row-2 self-start shrink-0" data-name="Examples" data-node-id="28:1741">
      <div className="flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="28:1742">
        <h3 className="block leading-[1.2]">Reflection</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="28:1745">
        <p className="leading-[1.2]">This project highlighted the importance of translating strong offline branding into digital experiences and showed how thoughtful UI decisions in high-intent ecommerce moments can directly impact commercial performance.</p>
      </div>
    </div>
  );
}

function ContentDesktop10() {
  return (
    <div className="gap-x-[32px] gap-y-[64px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="28:1555">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="28:1556">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">05</span>
          <span className="leading-[1.1]">{` Outcome`}</span>
        </h2>
      </div>
      <ExamplesDesktop1 />
      <ExamplesDesktop2 />
    </div>
  );
}

function OutcomeSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Outcome section" id="outcome" tabIndex={-1} data-node-id="28:1554">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[230px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop10 />
        </div>
      </div>
    </section>
  );
}

function LegalDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center min-w-px relative" data-name="Legal" data-node-id="I12:450;1:183">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I12:450;35:1997">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I12:450;35:1997;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:450;35:1997;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I12:450;35:2012">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I12:450;35:2012;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:450;35:2012;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="I12:450;1:182">
      <LegalDesktop />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I12:450;110:541">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I12:450;110:541;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I12:450;110:541;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentDesktop11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I12:450;1:181">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col justify-end size-full">
        <div className="content-stretch flex flex-col items-start justify-end pb-[24px] pt-[40px] px-[32px] relative size-full">
          <TextDesktop />
        </div>
      </div>
    </div>
  );
}

function MainDesktop() {
  return (
    <main className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" tabIndex={-1} data-name="Main" id="top" data-node-id="12:143">
      <HeroSectionDesktop />
      <IntroSectionDesktop />
      <TableOfContentsDesktop />
      <OverviewSectionDesktop />
      <TheChallengeSectionDesktop />
      <WhatIDidSectionDesktop />
      <KeySectionDesktop />
      <OutcomeSectionDesktop />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="12:450">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentDesktop11 />
        </div>
      </footer>
    </main>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-white content-stretch flex items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-12_139" data-height="6951" data-name="Desktop" data-node-id="12:139" data-width="1280">
      <NavigationDesktop />
      <MainDesktop />
    </div>
  );
}

function Desktop() {
  const { width } = useActiveBreakpoint();
  if (width < 800) {
    return <MobileMobile />;
  }
  if (width < 1280) {
    return <TabletTablet />;
  }
  return <DesktopDesktop />;
}

export default Desktop;
