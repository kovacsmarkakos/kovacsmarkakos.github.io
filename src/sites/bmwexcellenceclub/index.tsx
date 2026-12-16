import MobileNavigation, { ContentsLink } from "../MobileNavigation";
import { useActiveBreakpoint } from "./breakpoint";
const imgHero = "/assets/06381d7dde29ef80261acbc92b27f428e296b3fc.avif";
const imgLandingDesktop = "/assets/4a865d190f5df8fb8b2b869340c696eee4581893.avif";
const imgLandingMobile = "/assets/b91f521e2cd631a7f7a28af8eacbfdcaac84a4eb.avif";
const imgPremiumOffersConciergeSpecific = "/assets/9d1e0689edfb105ff1c4e9df378eb3666f73fdaf.avif";
const imgOffersMobile = "/assets/13c6875b44d0fc8af224a3504dbd500c62d47381.avif";
const imgAccountMobile1 = "/assets/8f82a13e4cdc7ec184870f84e6bbd384b3dab32e.avif";
const imgBespokeEvents = "/assets/91a41849d259defc3da48ab386430de02ad1f358.avif";
const imgComponents = "/assets/3aa52ac99fa35636a4f09e7f8e00e39084a9c898.avif";
const imgHeaderFooterNavigation = "/assets/1a6b792e524a7af491a2156a9eee9290afc01725.avif";
const imgLoginRegisterPasswordReset = "/assets/28313390bcd76646ef725e2fdcb89a9a63b6fc83.avif";


function MobileNavMobile() {
  return <MobileNavigation nodeId="73:575" className="bg-white fixed left-0 right-0 top-0 z-[9999]" />;
}

function HeroMobile() {
  return (
    <div className="h-[292px] pointer-events-none relative shrink-0 w-full" data-name="Hero" data-node-id="73:486">
      <img alt="BMW Excellence Club Website Hero" className="absolute inset-0 max-w-none object-cover size-full" src={imgHero} fetchPriority="high" decoding="async" />
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0" />
    </div>
  );
}

function Frame13Mobile() {
  return (
    <div className="col-1 content-stretch cursor-pointer flex flex-col gap-[12px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-node-id="73:490">
      <a className="relative shrink-0 w-full" data-name="Link" href="#overview" data-node-id="73:491">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:491;1:316">
            <p className="leading-[1.2]">About project</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:491;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0 w-full" href="https://www.bmwexcellenceclub.co.za" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="73:492">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:492;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:492;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function ContentMobile1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:489">
      <Frame13Mobile />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="73:493">
        <h1 className="block leading-[1.1]">BMW Excellence Club</h1>
      </div>
    </div>
  );
}

function IntroSectionMobile() {
  return (
    <section className="relative shrink-0 w-full" data-name="Intro section" data-node-id="73:488">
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
    <ol className="col-1 content-stretch flex flex-col gap-[10px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="List" data-node-id="73:496">
      <ContentsLink nodeId="73:497" className="block cursor-pointer size-full" number="01" />
      <ContentsLink nodeId="73:498" className="block cursor-pointer size-full" linkTitle="The Challenge" number="02" />
      <ContentsLink nodeId="73:499" className="block cursor-pointer size-full" linkTitle="What I did" number="03" />
      <ContentsLink nodeId="73:500" className="block cursor-pointer size-full" linkTitle="Design Approach" number="04" />
      <ContentsLink nodeId="73:501" className="block cursor-pointer size-full" linkTitle="Outcome" number="05" />
    </ol>
  );
}

function ContentMobile2() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:495">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[24px] text-black tracking-[-0.48px]" data-node-id="73:502">
        <h2 className="block leading-[1.2]">Contents</h2>
      </div>
      <ListMobile />
    </div>
  );
}

function TableOfContentsMobile() {
  return (
    <section aria-label="Table of contents" className="relative shrink-0 w-full" data-name="Table of contents" data-node-id="73:494">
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
    <div className="col-1 content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Block" data-node-id="73:506">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:507">
        <h3 className="block leading-[1.2]">Members-Only Luxury Platform</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="73:508">
        <p className="leading-[1.2] mb-0">Client: BMW Group South Africa</p>
        <p className="leading-[1.2] mb-0">{`Industry: Luxury concierge & lifestyle services`}</p>
        <p className="leading-[1.2] mb-0">Market: South Africa (part of a global programme across selected markets)</p>
        <p className="leading-[1.2] mb-0">Platform: Custom invite-only membership site</p>
        <p className="leading-[1.2]">Role: UI/UX Designer</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="73:509">
        <p className="leading-[1.2] mb-0">BMW Excellence Club is BMW’s invite-only lifestyle and owners’ programme, offering concierge services, exclusive events, travel experiences, and premium benefits for selected BMW owners.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">BMW Group South Africa needed a dedicated digital platform where members could securely access these benefits, explore events, and manage their accounts — all while strictly adhering to BMW’s global CI and design standards.</p>
      </div>
    </div>
  );
}

function ContentMobile3() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:504">
      <div className="col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="73:505">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Overview section" id="overview" tabIndex={-1} data-node-id="73:503">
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
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Block" data-node-id="73:513">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="73:514">
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Present</span>
          <span className="leading-[1.2]">{` a wide range of luxury benefits, offers, and events in a clear, digestible way`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Create</span>
          <span className="leading-[1.2]">{` a premium, frictionless experience for an invite-only audience`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Design</span>
          <span className="leading-[1.2]">{` both logged-out and logged-in experiences, including full account management`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p>
          <span className="leading-[1.2] text-black">Follow</span>
          <span className="leading-[1.2]">{` BMW’s CI and UX guidelines with no deviation, ensuring full brand consistency`}</span>
        </p>
      </div>
    </div>
  );
}

function ContentMobile4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:511">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="73:512">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="The Challenge section" id="the-challenge" tabIndex={-1} data-node-id="73:510">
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
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Block" data-node-id="73:518">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:519">
        <p className="leading-[1.2]">I was responsible for the UX and UI design across the entire platform, including:</p>
      </div>
    </div>
  );
}

function ContentMobile5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:516">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="73:517">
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
    <div className="bg-[#e0e0e0] col-1 h-[440px] justify-self-stretch relative row-2 shrink-0" data-node-id="73:521">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] p-[16px] relative size-full">
          <div className="aspect-[1329/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Landing- Desktop" data-node-id="2021:5582">
            <img alt="BMW Excellence Club landing page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[249/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Landing- Mobile" data-node-id="2021:5588">
            <img alt="BMW Excellence Club landing page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7Mobile() {
  return (
    <div className="bg-[#e0e0e0] col-1 h-[440px] justify-self-stretch relative row-4 self-start shrink-0" data-node-id="73:524">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[16px] relative size-full">
          <div className="aspect-[2047/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Premium Offers, Concierge Specific" data-node-id="84:1558">
            <img alt="BMW Excellence Club premium offer detail page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPremiumOffersConciergeSpecific} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[321/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Offers - Mobile" data-node-id="84:1563">
            <img alt="BMW Excellence Club offer detail page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgOffersMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5Mobile() {
  return (
    <div className="col-1 h-[624px] justify-self-stretch relative row-5 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="73:527">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="aspect-[390/2300] relative shrink-0 w-full" data-name="accountMobile 1" data-node-id="84:1569">
            <img alt="BMW Excellence Club member account page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAccountMobile1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Mobile() {
  return (
    <div className="col-1 h-[440px] justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="73:529">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="aspect-[1086/4096] relative shrink-0 w-full" data-name="Bespoke Events" data-node-id="84:1507">
            <img alt="BMW Excellence Club events listing page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBespokeEvents} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentMobile6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(5,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="73:520">
      <Frame1Mobile />
      <Frame7Mobile />
      <Frame5Mobile />
      <Frame8Mobile />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="73:531">
        <h3 className="block leading-[1.2]">Designing all page layouts for desktop and mobile</h3>
      </div>
    </div>
  );
}

function Frame1Mobile1() {
  return (
    <div className="bg-[#e0e0e0] col-1 justify-self-stretch relative row-2 self-start shrink-0" data-node-id="73:533">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] p-[16px] relative size-full">
          <div className="aspect-[4096/2776] col-[1/span_4] justify-self-stretch relative row-1 shrink-0" data-name="Components" data-node-id="84:1533">
            <img alt="BMW Excellence Club form and button components" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgComponents} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Mobile1() {
  return (
    <div className="col-1 justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="73:535">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="aspect-[4096/3708] relative shrink-0 w-full" data-name="Header, Footer, Navigation" data-node-id="84:1538">
            <img alt="BMW Excellence Club header, footer and navigation menu designs" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeaderFooterNavigation} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentMobile7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="73:532">
      <Frame1Mobile1 />
      <Frame8Mobile1 />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="73:537">
        <h3 className="block leading-[1.2]">Creating a reusable UI component system based strictly on BMW’s CI</h3>
      </div>
    </div>
  );
}

function Frame1Mobile2() {
  return (
    <div className="bg-[#e0e0e0] col-1 justify-self-stretch relative row-2 self-start shrink-0" data-node-id="73:539">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] p-[16px] relative size-full">
          <div className="aspect-[2896/3187] col-1 justify-self-stretch relative row-1 shrink-0" data-name="Login,register,Password Reset" data-node-id="84:1548">
            <img alt="BMW Excellence Club login, registration and password reset screens" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLoginRegisterPasswordReset} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentMobile8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="73:538">
      <Frame1Mobile2 />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="73:543">
        <h3 className="block leading-[1.2]">Designing user flows for: login and registration, account verification, password reset, logged-in member journeys</h3>
      </div>
    </div>
  );
}

function WhatIDidSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="What I did section" id="what-i-did" tabIndex={-1} data-node-id="73:515">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile5 />
          <ContentMobile6 />
          <ContentMobile7 />
          <ContentMobile8 />
        </div>
      </div>
    </section>
  );
}

function Row1Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="73:555">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:556">
        <p className="leading-[1.2]">Clear structure over complexity</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:557">
        <p className="leading-[1.2] mb-0 whitespace-pre-wrap">I focused on modular layouts and strong hierarchy to help members quickly understand:</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0 whitespace-pre-wrap">​</p>
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">What benefits are available</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">What events are coming up</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">How to take action</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Row2Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 2" data-node-id="73:558">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:559">
        <p className="leading-[1.2]">CI-driven consistency</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:560">
        <p className="leading-[1.2]">Every component, spacing rule, and interaction pattern was derived from BMW’s global design language, resulting in a platform that feels unmistakably “BMW” while remaining intuitive.</p>
      </div>
    </div>
  );
}

function Row3Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 3" data-node-id="73:561">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:562">
        <p className="leading-[1.2]">Frictionless membership flows</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:563">
        <p className="leading-[1.2]">Authentication and account-related screens were designed to be predictable, clear, and reassuring, reducing friction in a high-value, invite-only experience.</p>
      </div>
    </div>
  );
}

function ExamplesMobile() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[40px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="73:554">
      <Row1Mobile />
      <Row2Mobile />
      <Row3Mobile />
    </div>
  );
}

function ContentMobile9() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:552">
      <div className="col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="73:553">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">04</span>
          <span className="leading-[1.1]">{` Design Approach`}</span>
        </h2>
      </div>
      <ExamplesMobile />
    </div>
  );
}

function KeySectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Key section" id="design-approach" tabIndex={-1} data-node-id="73:551">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile9 />
        </div>
      </div>
    </section>
  );
}

function Row1Mobile1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="73:569">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:570">
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">A premium, easy-to-use membership platform aligned with BMW’s global brand</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Improved discoverability of benefits, events, and services</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Consistent experience across devices</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">A scalable UI system supporting future content and programme expansion</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ExamplesMobile1() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="73:567">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="73:568">
        <h3 className="block leading-[1.2]">Outcome</h3>
      </div>
      <Row1Mobile1 />
    </div>
  );
}

function ExamplesMobile2() {
  return (
    <div className="[word-break:break-word] col-1 content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch leading-[0] relative row-3 self-start shrink-0" data-name="Examples" data-node-id="73:571">
      <div className="flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="73:572">
        <h3 className="block leading-[1.2]">What This Project Shows</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:573">
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Ability to design within strict corporate CI systems</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Strong attention to detail and consistency</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Experience designing complex, authenticated platforms</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">Clear UX thinking applied to luxury digital products</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ContentMobile10() {
  return (
    <div className="gap-x-[32px] gap-y-[64px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:565">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="73:566">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Outcome section" id="outcome" tabIndex={-1} data-node-id="73:564">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile10 />
        </div>
      </div>
    </section>
  );
}

function LegalMobile() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Legal" data-node-id="I73:574;35:2098">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I73:574;35:2100">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:574;35:2100;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:574;35:2100;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I73:574;35:2102">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:574;35:2102;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:574;35:2102;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextMobile() {
  return (
    <div className="content-stretch cursor-pointer flex flex-col gap-[32px] items-end justify-end relative shrink-0 w-full" data-name="Text" data-node-id="I73:574;35:2097">
      <LegalMobile />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I73:574;35:2104">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:574;35:2104;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:574;35:2104;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentMobile11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I73:574;1:227">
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
    <main className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" tabIndex={-1} data-name="Main" id="top" data-node-id="73:487">
      <HeroMobile />
      <IntroSectionMobile />
      <TableOfContentsMobile />
      <OverviewSectionMobile />
      <TheChallengeSectionMobile />
      <WhatIDidSectionMobile />
      <KeySectionMobile />
      <OutcomeSectionMobile />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="73:574">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentMobile11 />
        </div>
      </footer>
    </main>
  );
}

function MobileMobile() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-73_484" data-height="6928.09765625" data-name="Mobile" data-node-id="73:484" data-width="375">
      <MobileNavMobile />
      <MainMobile />
    </div>
  );
}

function RiLinkedinBoxFillTablet() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="I73:483;35:2157">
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
    <a className="content-stretch cursor-pointer flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Go to LinkedIn" data-node-id="I73:483;35:2156">
      <RiLinkedinBoxFillTablet />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="I73:483;35:2159">
        <p className="leading-[1.2] text-[13px] tracking-[-0.26px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineTablet() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="I73:483;35:2161">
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
    <a className="content-stretch cursor-pointer flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Send Email" data-node-id="I73:483;35:2160">
      <MdiEmailArrowRightOutlineTablet />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="I73:483;35:2163">
        <p className="leading-[1.2] text-[13px] tracking-[-0.26px]">Email</p>
      </div>
    </a>
  );
}

function TopLinksTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center justify-end min-w-px relative" data-name="Top links" data-node-id="I73:483;1:253">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.26px] whitespace-nowrap" data-node-id="I73:483;35:2154">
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
    <div className="content-stretch flex gap-[8px] items-start justify-end py-[14px] relative shrink-0 w-full" data-name="Logo" data-node-id="I73:483;1:251">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="I73:483;35:2141">
        <p className="leading-[20px]">Mark Kovacs Design</p>
      </div>
      <TopLinksTablet />
    </div>
  );
}

function LabelsTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[32px] items-center relative shrink-0 w-full" data-name="Labels" data-node-id="I73:483;1:257">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I73:483;90:467">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:483;90:467;1:316">
            <p className="leading-[1.2]">Intro</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:483;90:467;1:317">
            <p className="leading-[1.2]">01</p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I73:483;90:480">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:483;90:480;1:316">
            <p className="leading-[1.2]">About</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:483;90:480;1:317">
            <p className="leading-[1.2]">02</p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I73:483;90:481">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:483;90:481;1:316">
            <p className="leading-[1.2]">Work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:483;90:481;1:317">
            <p className="leading-[1.2]">03</p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I73:483;90:482">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:483;90:482;1:316">
            <p className="leading-[1.2]">Contact</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:483;90:482;1:317">
            <p className="leading-[1.2]">04</p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentsTablet() {
  return (
    <div className="content-stretch flex flex-col items-start py-[14px] relative shrink-0 w-full" data-name="Contents" data-node-id="I73:483;1:256">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <LabelsTablet />
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Content" data-node-id="I73:483;1:250">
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
    <nav aria-label="Main navigation" className="bg-white fixed left-0 right-0 top-0 z-[9999]" data-name="Navigation" data-node-id="73:483">
      <div className="content-stretch flex items-start relative size-full">
        <ContentTablet />
      </div>
    </nav>
  );
}

function HeroTablet() {
  return (
    <div className="h-[540px] pointer-events-none relative shrink-0 w-full" data-name="Hero" data-node-id="73:393">
      <img alt="BMW Excellence Club Website Hero" className="absolute inset-0 max-w-none object-cover size-full" src={imgHero} fetchPriority="high" decoding="async" />
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0" />
    </div>
  );
}

function Frame13Tablet() {
  return (
    <div className="col-[6/span_3] content-stretch cursor-pointer flex flex-col gap-[12px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="73:398">
      <a className="relative shrink-0" data-name="Link" href="#overview" data-node-id="73:399">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:399;1:316">
            <p className="leading-[1.2]">About project</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:399;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bmwexcellenceclub.co.za" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="73:400">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:400;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:400;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function ContentTablet1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:396">
      <div className="[word-break:break-word] col-[1/span_5] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="73:397">
        <h1 className="block leading-[1.1]">BMW Excellence Club</h1>
      </div>
      <Frame13Tablet />
    </div>
  );
}

function IntroSectionTablet() {
  return (
    <section className="relative shrink-0 w-full" data-name="Intro section" data-node-id="73:395">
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
    <ol className="col-[5/span_4] content-stretch flex flex-col gap-[10px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="List" data-node-id="73:404">
      <ContentsLink nodeId="73:405" className="block cursor-pointer size-full" number="01" />
      <ContentsLink nodeId="73:406" className="block cursor-pointer size-full" linkTitle="The Challenge" number="02" />
      <ContentsLink nodeId="73:407" className="block cursor-pointer size-full" linkTitle="What I did" number="03" />
      <ContentsLink nodeId="73:408" className="block cursor-pointer size-full" linkTitle="Design Approach" number="04" />
      <ContentsLink nodeId="73:409" className="block cursor-pointer size-full" linkTitle="Outcome" number="05" />
    </ol>
  );
}

function ContentTablet2() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:402">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[26px] text-black tracking-[-0.52px]" data-node-id="73:403">
        <h2 className="block leading-[1.2]">Contents</h2>
      </div>
      <ListTablet />
    </div>
  );
}

function TableOfContentsTablet() {
  return (
    <section aria-label="Table of contents" className="relative shrink-0 w-full" data-name="Table of contents" data-node-id="73:401">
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
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="73:413">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:414">
        <h3 className="block leading-[1.2]">Members-Only Luxury Platform</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="73:415">
        <p className="leading-[1.2] mb-0">Client: BMW Group South Africa</p>
        <p className="leading-[1.2] mb-0">{`Industry: Luxury concierge & lifestyle services`}</p>
        <p className="leading-[1.2] mb-0">Market: South Africa (part of a global programme across selected markets)</p>
        <p className="leading-[1.2] mb-0">Platform: Custom invite-only membership site</p>
        <p className="leading-[1.2]">Role: UI/UX Designer</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="73:416">
        <p className="leading-[1.2] mb-0">BMW Excellence Club is BMW’s invite-only lifestyle and owners’ programme, offering concierge services, exclusive events, travel experiences, and premium benefits for selected BMW owners.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">BMW Group South Africa needed a dedicated digital platform where members could securely access these benefits, explore events, and manage their accounts — all while strictly adhering to BMW’s global CI and design standards.</p>
      </div>
    </div>
  );
}

function ContentTablet3() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:411">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="73:412">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Overview section" id="overview" tabIndex={-1} data-node-id="73:410">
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
    <div className="col-[5/span_4] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="73:420">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="73:421">
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Present</span>
          <span className="leading-[1.2]">{` a wide range of luxury benefits, offers, and events in a clear, digestible way`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Create</span>
          <span className="leading-[1.2]">{` a premium, frictionless experience for an invite-only audience`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Design</span>
          <span className="leading-[1.2]">{` both logged-out and logged-in experiences, including full account management`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p>
          <span className="leading-[1.2] text-black">Follow</span>
          <span className="leading-[1.2]">{` BMW’s CI and UX guidelines with no deviation, ensuring full brand consistency`}</span>
        </p>
      </div>
    </div>
  );
}

function ContentTablet4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:418">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="73:419">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="The Challenge section" id="the-challenge" tabIndex={-1} data-node-id="73:417">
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
    <div className="col-[5/span_4] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="73:425">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:426">
        <p className="leading-[1.2]">I was responsible for the UX and UI design across the entire platform, including:</p>
      </div>
    </div>
  );
}

function ContentTablet5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:423">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="73:424">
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
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="73:428">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[1329/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Landing- Desktop" data-node-id="2021:5581">
            <img alt="BMW Excellence Club landing page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[249/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Landing- Mobile" data-node-id="2021:5587">
            <img alt="BMW Excellence Club landing page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Tablet() {
  return (
    <div className="col-[6/span_3] h-[528px] justify-self-stretch relative row-2 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="73:431">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="h-[464px] relative shrink-0 w-[123px]" data-name="Bespoke Events" data-node-id="84:1506">
            <img alt="BMW Excellence Club events listing page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBespokeEvents} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5Tablet() {
  return (
    <div className="col-[1/span_2] h-[440px] justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="73:433">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[390/2300] relative shrink-0 w-full" data-name="accountMobile 1" data-node-id="84:1568">
            <img alt="BMW Excellence Club member account page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAccountMobile1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7Tablet() {
  return (
    <div className="bg-[#e0e0e0] col-[3/span_6] h-[440px] justify-self-stretch relative row-3 self-start shrink-0" data-node-id="73:435">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[2047/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Premium Offers, Concierge Specific" data-node-id="84:1557">
            <img alt="BMW Excellence Club premium offer detail page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPremiumOffersConciergeSpecific} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[321/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Offers - Mobile" data-node-id="84:1562">
            <img alt="BMW Excellence Club offer detail page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgOffersMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="73:427">
      <Frame1Tablet />
      <Frame8Tablet />
      <Frame5Tablet />
      <Frame7Tablet />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="73:438">
        <h3 className="block leading-[1.2]">Designing all page layouts for desktop and mobile</h3>
      </div>
    </div>
  );
}

function Frame1Tablet1() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="73:440">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[4096/2776] col-1 justify-self-stretch relative row-1 shrink-0" data-name="Components" data-node-id="84:1532">
            <img alt="BMW Excellence Club form and button components" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgComponents} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Tablet1() {
  return (
    <div className="col-[6/span_3] justify-self-stretch relative row-2 self-stretch shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="73:442">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[4096/3708] relative shrink-0 w-full" data-name="Header, Footer, Navigation" data-node-id="84:1537">
            <img alt="BMW Excellence Club header, footer and navigation menu designs" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeaderFooterNavigation} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="73:439">
      <Frame1Tablet1 />
      <Frame8Tablet1 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="73:444">
        <h3 className="block leading-[1.2]">Creating a reusable UI component system based strictly on BMW’s CI</h3>
      </div>
    </div>
  );
}

function Frame1Tablet2() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_8] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="73:446">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] p-[32px] relative size-full">
          <div className="aspect-[2896/3187] col-1 justify-self-stretch relative row-1 shrink-0" data-name="Login,register,Password Reset" data-node-id="84:1547">
            <img alt="BMW Excellence Club login, registration and password reset screens" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLoginRegisterPasswordReset} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="73:445">
      <Frame1Tablet2 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="73:450">
        <h3 className="block leading-[1.2]">Designing user flows for: login and registration, account verification, password reset, logged-in member journeys</h3>
      </div>
    </div>
  );
}

function WhatIDidSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="What I did section" id="what-i-did" tabIndex={-1} data-node-id="73:422">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center pb-[80px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet5 />
          <ContentTablet6 />
          <ContentTablet7 />
          <ContentTablet8 />
        </div>
      </div>
    </section>
  );
}

function Row1Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="73:462">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:463">
        <p className="leading-[1.2]">Clear structure over complexity</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:464">
        <p className="leading-[1.2] mb-0 whitespace-pre-wrap">I focused on modular layouts and strong hierarchy to help members quickly understand:</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0 whitespace-pre-wrap">​</p>
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">What benefits are available</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">What events are coming up</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">How to take action</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Row2Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 2" data-node-id="73:466">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:467">
        <p className="leading-[1.2]">CI-driven consistency</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:468">
        <p className="leading-[1.2]">Every component, spacing rule, and interaction pattern was derived from BMW’s global design language, resulting in a platform that feels unmistakably “BMW” while remaining intuitive.</p>
      </div>
    </div>
  );
}

function Row3Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 3" data-node-id="73:469">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:470">
        <p className="leading-[1.2]">Frictionless membership flows</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:471">
        <p className="leading-[1.2]">Authentication and account-related screens were designed to be predictable, clear, and reassuring, reducing friction in a high-value, invite-only experience.</p>
      </div>
    </div>
  );
}

function ExamplesTablet() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[40px] items-start justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Examples" data-node-id="73:461">
      <Row1Tablet />
      <Row2Tablet />
      <Row3Tablet />
    </div>
  );
}

function ContentTablet9() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:459">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="73:460">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">04</span>
          <span className="leading-[1.1]">{` Design Approach`}</span>
        </h2>
      </div>
      <ExamplesTablet />
    </div>
  );
}

function KeySectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Key section" id="design-approach" tabIndex={-1} data-node-id="73:458">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet9 />
        </div>
      </div>
    </section>
  );
}

function Row1Tablet1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="73:477">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:478">
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">A premium, easy-to-use membership platform aligned with BMW’s global brand</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Improved discoverability of benefits, events, and services</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Consistent experience across devices</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">A scalable UI system supporting future content and programme expansion</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ExamplesTablet1() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="73:475">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="73:476">
        <h3 className="block leading-[1.2]">Outcome</h3>
      </div>
      <Row1Tablet1 />
    </div>
  );
}

function ExamplesTablet2() {
  return (
    <div className="[word-break:break-word] col-[5/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch leading-[0] relative row-2 self-start shrink-0" data-name="Examples" data-node-id="73:479">
      <div className="flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="73:480">
        <h3 className="block leading-[1.2]">What This Project Shows</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="73:481">
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Ability to design within strict corporate CI systems</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Strong attention to detail and consistency</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">Experience designing complex, authenticated platforms</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">Clear UX thinking applied to luxury digital products</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ContentTablet10() {
  return (
    <div className="gap-x-[32px] gap-y-[64px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:473">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="73:474">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Outcome section" id="outcome" tabIndex={-1} data-node-id="73:472">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet10 />
        </div>
      </div>
    </section>
  );
}

function LegalTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center min-w-px relative" data-name="Legal" data-node-id="I73:482;35:2054">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I73:482;35:2056">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:482;35:2056;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:482;35:2056;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I73:482;35:2058">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:482;35:2058;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:482;35:2058;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="I73:482;35:2053">
      <LegalTablet />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I73:482;35:2060">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I73:482;35:2060;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:482;35:2060;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentTablet11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I73:482;1:204">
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
    <main className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" tabIndex={-1} data-name="Main" id="top" data-node-id="73:394">
      <HeroTablet />
      <IntroSectionTablet />
      <TableOfContentsTablet />
      <OverviewSectionTablet />
      <TheChallengeSectionTablet />
      <WhatIDidSectionTablet />
      <KeySectionTablet />
      <OutcomeSectionTablet />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="73:482">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentTablet11 />
        </div>
      </footer>
    </main>
  );
}

function TabletTablet() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-73_391" data-height="5760.52490234375" data-name="Tablet" data-node-id="73:391" data-width="800">
      <NavigationTablet />
      <MainTablet />
    </div>
  );
}

function LogoDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Logo" data-node-id="I73:299;1:236">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[32px] pr-[20px] py-[30px] relative size-full">
          <a className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black whitespace-nowrap" href="/" target="_self" data-node-id="I73:299;30:1772">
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
    <div className="relative shrink-0 w-full" data-name="List" data-node-id="I73:299;1:238">
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0 pointer-events-none" />
      <ol className="content-stretch flex flex-col gap-[12px] items-start pb-[30px] pl-[32px] pr-[20px] relative size-full">
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I73:299;1:239">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I73:299;1:239;1:316">
                <p className="leading-[1.2]">Intro</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:299;1:239;1:317">
                <p className="leading-[1.2]">01</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I73:299;1:240">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I73:299;1:240;1:316">
                <p className="leading-[1.2]">About</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:299;1:240;1:317">
                <p className="leading-[1.2]">02</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I73:299;1:241">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I73:299;1:241;1:316">
                <p className="leading-[1.2]">Work</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:299;1:241;1:317">
                <p className="leading-[1.2]">03</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I73:299;1:242">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I73:299;1:242;1:316">
                <p className="leading-[1.2]">Contact</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:299;1:242;1:317">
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
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="I73:299;32:1858">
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
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Go to LinkedIn" data-node-id="I73:299;32:1857">
      <RiLinkedinBoxFillDesktop />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="I73:299;32:1860">
        <p className="leading-[1.2] text-[15px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineDesktop() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="I73:299;32:1862">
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
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Send Email" data-node-id="I73:299;32:1861">
      <MdiEmailArrowRightOutlineDesktop />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="I73:299;32:1864">
        <p className="leading-[1.2] text-[15px]">Email</p>
      </div>
    </a>
  );
}

function Frame18Desktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-node-id="I73:299;32:1856">
      <GoToLinkedInDesktop />
      <SendEmailDesktop />
    </div>
  );
}

function ContactDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Contact" data-node-id="I73:299;1:245">
      <div className="content-stretch flex flex-col gap-[24px] items-start pl-[32px] pr-[20px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I73:299;32:1897">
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
    <nav aria-label="Main navigation" className="bg-white shrink-0 sticky top-0 w-[250px]" data-name="Navigation" data-node-id="73:299">
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-[30px] relative size-full">
        <LogoDesktop />
        <ListDesktop />
        <ContactDesktop />
      </div>
    </nav>
  );
}

function HeroDesktop() {
  return (
    <div className="h-[540px] pointer-events-none relative shrink-0 w-full" data-name="Hero" data-node-id="73:301">
      <img alt="BMW Excellence Club Website Hero" className="absolute inset-0 max-w-none object-cover size-full" src={imgHero} fetchPriority="high" decoding="async" />
      <div aria-hidden className="absolute border-[#0000001a] border-b border-l border-solid inset-0" />
    </div>
  );
}

function Frame13Desktop() {
  return (
    <div className="col-[7/span_2] content-stretch cursor-pointer flex flex-col gap-[12px] items-start justify-center justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="73:306">
      <a className="relative shrink-0" data-name="Link" href="#overview" data-node-id="73:307">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I73:307;1:316">
            <p className="leading-[1.2]">About project</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:307;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bmwexcellenceclub.co.za" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="73:308">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I73:308;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:308;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function ContentDesktop() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:304">
      <div className="[word-break:break-word] col-[1/span_5] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="73:305">
        <h1 className="block leading-[1.1]">BMW Excellence Club</h1>
      </div>
      <Frame13Desktop />
    </div>
  );
}

function IntroSectionDesktop() {
  return (
    <section className="relative shrink-0 w-full" data-name="Intro section" data-node-id="73:303">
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
    <ol className="col-[5/span_4] content-stretch flex flex-col gap-[10px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="List" data-node-id="73:311">
      <ContentsLink nodeId="73:312" className="block cursor-pointer size-full" number="01" />
      <ContentsLink nodeId="73:313" className="block cursor-pointer size-full" linkTitle="The Challenge" number="02" />
      <ContentsLink nodeId="73:314" className="block cursor-pointer size-full" linkTitle="What I did" number="03" />
      <ContentsLink nodeId="73:315" className="block cursor-pointer size-full" linkTitle="Design Approach" number="04" />
      <ContentsLink nodeId="73:316" className="block cursor-pointer size-full" linkTitle="Outcome" number="05" />
    </ol>
  );
}

function ContentDesktop1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:310">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[30px] text-black tracking-[-0.6px]" data-node-id="73:317">
        <h2 className="block leading-[1.2]">Contents</h2>
      </div>
      <ListDesktop1 />
    </div>
  );
}

function TableOfContentsDesktop() {
  return (
    <section aria-label="Table of contents" className="relative shrink-0 w-full" data-name="Table of contents" data-node-id="73:309">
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
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[24px] items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="73:321">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:322">
        <h3 className="block leading-[1.2]">Members-Only Luxury Platform</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="73:323">
        <p className="leading-[1.2] mb-0">Client: BMW Group South Africa</p>
        <p className="leading-[1.2] mb-0">{`Industry: Luxury concierge & lifestyle services`}</p>
        <p className="leading-[1.2] mb-0">Market: South Africa (part of a global programme across selected markets)</p>
        <p className="leading-[1.2] mb-0">Platform: Custom invite-only membership site</p>
        <p className="leading-[1.2]">Role: UI/UX Designer</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full whitespace-pre-wrap" data-node-id="73:324">
        <p className="leading-[1.2] mb-0">BMW Excellence Club is BMW’s invite-only lifestyle and owners’ programme, offering concierge services, exclusive events, travel experiences, and premium benefits for selected BMW owners.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">BMW Group South Africa needed a dedicated digital platform where members could securely access these benefits, explore events, and manage their accounts — all while strictly adhering to BMW’s global CI and design standards.</p>
      </div>
    </div>
  );
}

function ContentDesktop2() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:319">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="73:320">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Overview section" id="overview" tabIndex={-1} data-node-id="73:318">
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
    <div className="col-[5/span_4] content-stretch flex flex-col items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="73:328">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-black tracking-[-0.18px] w-full whitespace-pre-wrap" data-node-id="73:329">
        <p className="mb-0">
          <span className="leading-[1.2]">Present</span>
          <span className="leading-[1.2] text-[#575757]">{` a wide range of luxury benefits, offers, and events in a clear, digestible way`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2]">Create</span>
          <span className="leading-[1.2] text-[#575757]">{` a premium, frictionless experience for an invite-only audience`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2]">Design</span>
          <span className="leading-[1.2] text-[#575757]">{` both logged-out and logged-in experiences, including full account management`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p>
          <span className="leading-[1.2]">Follow</span>
          <span className="leading-[1.2] text-[#575757]">{` BMW’s CI and UX guidelines with no deviation, ensuring full brand consistency`}</span>
        </p>
      </div>
    </div>
  );
}

function ContentDesktop3() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:326">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="73:327">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="The Challenge section" id="the-challenge" tabIndex={-1} data-node-id="73:325">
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
    <div className="col-[5/span_4] content-stretch flex flex-col items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="73:333">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="73:334">
        <p className="leading-[1.2]">I was responsible for the UX and UI design across the entire platform, including:</p>
      </div>
    </div>
  );
}

function ContentDesktop4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:331">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="73:332">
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
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="73:336">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[1329/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Landing- Desktop" data-node-id="2021:5577">
            <img alt="BMW Excellence Club landing page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingDesktop} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[249/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Landing- Mobile" data-node-id="2021:5583">
            <img alt="BMW Excellence Club landing page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLandingMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5Desktop() {
  return (
    <div className="col-[1/span_2] h-[480px] justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="73:339">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[390/2300] relative shrink-0 w-full" data-name="accountMobile 1" data-node-id="84:1565">
            <img alt="BMW Excellence Club member account page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAccountMobile1} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7Desktop() {
  return (
    <div className="bg-[#e0e0e0] col-[3/span_6] h-[480px] justify-self-stretch relative row-3 self-start shrink-0" data-node-id="73:341">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[2047/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="Premium Offers, Concierge Specific" data-node-id="84:1554">
            <img alt="BMW Excellence Club premium offer detail page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPremiumOffersConciergeSpecific} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[321/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="Offers - Mobile" data-node-id="84:1559">
            <img alt="BMW Excellence Club offer detail page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgOffersMobile} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Desktop() {
  return (
    <div className="col-[6/span_3] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="73:344">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[1086/4096] relative shrink-0 w-full" data-name="Bespoke Events" data-node-id="84:1503">
            <img alt="BMW Excellence Club events listing page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBespokeEvents} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="73:335">
      <Frame1Desktop />
      <Frame5Desktop />
      <Frame7Desktop />
      <Frame8Desktop />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="73:346">
        <h3 className="block leading-[1.2]">Designing all page layouts for desktop and mobile</h3>
      </div>
    </div>
  );
}

function Frame1Desktop1() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="73:348">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[4096/2776] col-[1/span_4] justify-self-stretch relative row-1 shrink-0" data-name="Components" data-node-id="84:1529">
            <img alt="BMW Excellence Club form and button components" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgComponents} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Desktop1() {
  return (
    <div className="col-[6/span_3] justify-self-stretch relative row-2 self-stretch shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="73:350">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[4096/3708] relative shrink-0 w-full" data-name="Header, Footer, Navigation" data-node-id="84:1534">
            <img alt="BMW Excellence Club header, footer and navigation menu designs" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeaderFooterNavigation} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="73:347">
      <Frame1Desktop1 />
      <Frame8Desktop1 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="73:352">
        <h3 className="block leading-[1.2]">Creating a reusable UI component system based strictly on BMW’s CI</h3>
      </div>
    </div>
  );
}

function Frame1Desktop2() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_8] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="73:354">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[2896/3187] col-1 justify-self-stretch relative row-1 shrink-0" data-name="Login,register,Password Reset" data-node-id="84:1539">
            <img alt="BMW Excellence Club login, registration and password reset screens" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLoginRegisterPasswordReset} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="73:353">
      <Frame1Desktop2 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="73:358">
        <h3 className="block leading-[1.2]">Designing user flows for: login and registration, account verification, password reset, logged-in member journeys</h3>
      </div>
    </div>
  );
}

function WhatIDidSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="What I did section" id="what-i-did" tabIndex={-1} data-node-id="73:330">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop4 />
          <ContentDesktop5 />
          <ContentDesktop6 />
          <ContentDesktop7 />
        </div>
      </div>
    </section>
  );
}

function Row1Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="73:370">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:371">
        <p className="leading-[1.2]">Clear structure over complexity</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="73:372">
        <p className="leading-[1.2] mb-0 whitespace-pre-wrap">I focused on modular layouts and strong hierarchy to help members quickly understand:</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0 whitespace-pre-wrap">​</p>
        <ul className="list-disc">
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">What benefits are available</span>
          </li>
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">What events are coming up</span>
          </li>
          <li className="ms-[27px]">
            <span className="leading-[1.2]">How to take action</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Row2Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 2" data-node-id="73:374">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:375">
        <p className="leading-[1.2]">CI-driven consistency</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="73:376">
        <p className="leading-[1.2]">Every component, spacing rule, and interaction pattern was derived from BMW’s global design language, resulting in a platform that feels unmistakably “BMW” while remaining intuitive.</p>
      </div>
    </div>
  );
}

function Row3Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 3" data-node-id="73:377">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="73:378">
        <p className="leading-[1.2]">Frictionless membership flows</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="73:379">
        <p className="leading-[1.2]">Authentication and account-related screens were designed to be predictable, clear, and reassuring, reducing friction in a high-value, invite-only experience.</p>
      </div>
    </div>
  );
}

function ExamplesDesktop() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[40px] items-start justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Examples" data-node-id="73:369">
      <Row1Desktop />
      <Row2Desktop />
      <Row3Desktop />
    </div>
  );
}

function ContentDesktop8() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:367">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="73:368">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">04</span>
          <span className="leading-[1.1]">{` Design Approach`}</span>
        </h2>
      </div>
      <ExamplesDesktop />
    </div>
  );
}

function KeySectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Key section" id="design-approach" tabIndex={-1} data-node-id="73:366">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop8 />
        </div>
      </div>
    </section>
  );
}

function Row1Desktop1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="73:385">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="73:386">
        <ul className="list-disc">
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">A premium, easy-to-use membership platform aligned with BMW’s global brand</span>
          </li>
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">Improved discoverability of benefits, events, and services</span>
          </li>
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">Consistent experience across devices</span>
          </li>
          <li className="ms-[27px]">
            <span className="leading-[1.2]">A scalable UI system supporting future content and programme expansion</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ExamplesDesktop1() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="73:383">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="73:384">
        <h3 className="block leading-[1.2]">Outcome</h3>
      </div>
      <Row1Desktop1 />
    </div>
  );
}

function ExamplesDesktop2() {
  return (
    <div className="[word-break:break-word] col-[5/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch leading-[0] relative row-2 self-start shrink-0" data-name="Examples" data-node-id="73:387">
      <div className="flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="73:388">
        <h3 className="block leading-[1.2]">What This Project Shows</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="73:389">
        <ul className="list-disc">
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">Ability to design within strict corporate CI systems</span>
          </li>
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">Strong attention to detail and consistency</span>
          </li>
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">Experience designing complex, authenticated platforms</span>
          </li>
          <li className="ms-[27px]">
            <span className="leading-[1.2]">Clear UX thinking applied to luxury digital products</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ContentDesktop9() {
  return (
    <div className="gap-x-[32px] gap-y-[64px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="73:381">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="73:382">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Outcome section" id="outcome" tabIndex={-1} data-node-id="73:380">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop9 />
        </div>
      </div>
    </section>
  );
}

function LegalDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center min-w-px relative" data-name="Legal" data-node-id="I73:390;1:183">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I73:390;35:1997">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I73:390;35:1997;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:390;35:1997;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I73:390;35:2012">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I73:390;35:2012;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:390;35:2012;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="I73:390;1:182">
      <LegalDesktop />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I73:390;110:541">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I73:390;110:541;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I73:390;110:541;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentDesktop10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I73:390;1:181">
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
    <main className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative self-stretch" tabIndex={-1} data-name="Main" id="top" data-node-id="73:302">
      <HeroDesktop />
      <IntroSectionDesktop />
      <TableOfContentsDesktop />
      <OverviewSectionDesktop />
      <TheChallengeSectionDesktop />
      <WhatIDidSectionDesktop />
      <KeySectionDesktop />
      <OutcomeSectionDesktop />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="73:390">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentDesktop10 />
        </div>
      </footer>
    </main>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-white content-stretch flex items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-73_298" data-height="5787" data-name="Desktop" data-node-id="73:298" data-width="1280">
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
