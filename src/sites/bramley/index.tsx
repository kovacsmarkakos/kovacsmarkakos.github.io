import MobileNavigation, { ContentsLink } from "../MobileNavigation";
import { useActiveBreakpoint } from "./breakpoint";
const imgHero = "/assets/b46cf0850a4237d7f5d3750fa12c8835f6743034.avif";
const imgImage11 = "/assets/327cd70cadba58d58607a96d0f1a32646980e154.avif";
const imgImage10 = "/assets/97d34ca788c1d9f864ef1e2a46e0c0f10278e397.avif";
const imgImage19 = "/assets/fa280466f872a6a138f3680ddf02bac1bf4ce9b7.avif";
const imgImage20 = "/assets/ab939732545a80a127bd9f2c8b9f3c5a3b31fbaf.avif";
const imgImage12 = "/assets/e3659f514507cb453e3cc98e1fc3769b052d626d.avif";
const imgImage21 = "/assets/a83c7bad93845275f22631937b0f720fb2216335.avif";
const imgImage13 = "/assets/72a3d0d53e97172e7fd442ec5f33de5c8e74fade.avif";
const imgImage14 = "/assets/7792a6601c632031c88e12ed5a6d9cb6acd5bbb7.avif";
const imgImage18 = "/assets/31666c5560953e2b1f8ccf664c10e473e74cd7d1.avif";
const imgImage15 = "/assets/a3f2c4b54fec90bf7148ef737720f46037ee91ed.avif";
const imgImage17 = "/assets/7b42346b0f2bda87bfcd89e582da35db06ca1460.avif";


function MobileNavMobile() {
  return <MobileNavigation nodeId="2017:4079" className="bg-white fixed left-0 right-0 top-0 z-[9999]" />;
}

function HeroMobile() {
  return (
    <div className="h-[292px] pointer-events-none relative shrink-0 w-full" data-name="Hero" data-node-id="2017:3999">
      <img alt="Bramley Website Hero" className="absolute inset-0 max-w-none object-cover size-full" src={imgHero} fetchPriority="high" decoding="async" />
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0" />
    </div>
  );
}

function Frame13Mobile() {
  return (
    <div className="col-1 content-stretch cursor-pointer flex flex-col gap-[12px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-node-id="2017:4002">
      <a className="relative shrink-0 w-full" data-name="Link" href="#overview" data-node-id="2017:4003">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:4003;1:316">
            <p className="leading-[1.2]">About project</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:4003;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0 w-full" href="https://www.bramleyproducts.co.uk/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="2017:4004">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:4004;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:4004;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function ContentMobile1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:4001">
      <Frame13Mobile />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="2017:4005">
        <h1 className="block leading-[1.1]">Bramley</h1>
      </div>
    </div>
  );
}

function IntroSectionMobile() {
  return (
    <section className="relative shrink-0 w-full" data-name="Intro section" data-node-id="2017:4000">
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
    <ol className="col-1 content-stretch flex flex-col gap-[10px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="List" data-node-id="2017:4008">
      <ContentsLink nodeId="2017:4009" className="block cursor-pointer size-full" number="01" />
      <ContentsLink nodeId="2017:4010" className="block cursor-pointer size-full" linkTitle="The Challenge" number="02" />
      <ContentsLink nodeId="2017:4011" className="block cursor-pointer size-full" linkTitle="What I did" number="03" />
      <ContentsLink nodeId="2017:4012" className="block cursor-pointer size-full" linkTitle="Key Design Decisions" number="04" />
      <ContentsLink nodeId="2017:4013" className="block cursor-pointer size-full" linkTitle="Outcome & Reflection" number="05" />
    </ol>
  );
}

function ContentMobile2() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:4007">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[24px] text-black tracking-[-0.48px]" data-node-id="2017:4014">
        <h2 className="block leading-[1.2]">Contents</h2>
      </div>
      <ListMobile />
    </div>
  );
}

function TableOfContentsMobile() {
  return (
    <section aria-label="Table of contents" className="relative shrink-0 w-full" data-name="Table of contents" data-node-id="2017:4006">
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
    <div className="col-1 content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Block" data-node-id="2017:4018">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="2017:4019">
        <h3 className="block leading-[1.2]">A warmer, easier-to-shop store for a loyal customer base, plus a dedicated trade site</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="2017:4020">
        <p className="leading-[1.2] mb-0">Client: Bramley</p>
        <p className="leading-[1.2] mb-0">{`Industry: Bath, body & skincare`}</p>
        <p className="leading-[1.2] mb-0">Market: United Kingdom</p>
        <p className="leading-[1.2] mb-0">Platform: Shopify</p>
        <p className="leading-[1.2]">Role: UI/UX Designer</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="2017:4021">
        <p className="leading-[1.2] mb-0">Bramley is a UK bath, body and skincare brand, female-founded and independent, with products made in the British countryside. The brand has a warm, calm voice and a strong sustainability story, including refillable products and compostable refill pouches.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">Bramley asked for a full redesign of its online store, with new features and a better experience to lift conversion. The project also included a separate site for its wholesale business.</p>
      </div>
    </div>
  );
}

function ContentMobile3() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:4016">
      <div className="col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="2017:4017">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Overview section" id="overview" tabIndex={-1} data-node-id="2017:4015">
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
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Block" data-node-id="2017:4025">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="2017:4026">
        <p className="mb-0">
          <span className="leading-[1.2]">
            Bramley already had loyal local customers who loved the products. The challenge was to keep that loyalty and make buying easier, not to start over.
            <br aria-hidden />
          </span>
          <span className="leading-[1.2] text-black">
            <br aria-hidden />
            Keep
          </span>
          <span className="leading-[1.2]">{` the brand's warmth and handmade feel in a modern, conversion-focused store`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Make</span>
          <span className="leading-[1.2]">{` reordering favourites quick for returning customers`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Add</span>
          <span className="leading-[1.2]">{` a subscription option so customers choose how often products arrive`}</span>
          <span className="leading-[1.2] text-black">
            <br aria-hidden />
            <br aria-hidden />
          </span>
        </p>
        <p>
          <span className="leading-[1.2] text-black">Serve</span>
          <span className="leading-[1.2]">{` hotels, spas and other trade buyers with a site built for them`}</span>
        </p>
      </div>
    </div>
  );
}

function ContentMobile4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:4023">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="2017:4024">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="The Challenge section" id="the-challenge" tabIndex={-1} data-node-id="2017:4022">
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
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Block" data-node-id="2017:4030">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:4031">
        <p className="leading-[1.2]">I was responsible for the UX and UI design across the entire platform, including:</p>
      </div>
    </div>
  );
}

function ContentMobile5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:4028">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="2017:4029">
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
    <div className="bg-[#e0e0e0] col-1 h-[440px] justify-self-stretch relative row-2 shrink-0" data-node-id="2017:4033">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] p-[16px] relative size-full">
          <div className="aspect-[1251/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="image 11" data-node-id="2021:7162">
            <img alt="Bramley homepage design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage11} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[569/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="image 10" data-node-id="2021:5603">
            <img alt="Bramley homepage design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage10} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7Mobile() {
  return (
    <div className="bg-[#e0e0e0] col-1 h-[440px] justify-self-stretch relative row-4 self-start shrink-0" data-node-id="2017:4036">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[16px] relative size-full">
          <div className="aspect-[1798/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="image 19" data-node-id="2025:3296">
            <img alt="Bramley product page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage19} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[358/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="image 20" data-node-id="2025:3304">
            <img alt="Bramley product page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage20} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Mobile() {
  return (
    <div className="col-1 h-[440px] justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="2017:4041">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="aspect-[1326/4096] relative shrink-0 w-full" data-name="image 12" data-node-id="2021:7311">
            <img alt="Bramley collection page with product grid, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5Mobile() {
  return (
    <div className="col-1 h-[624px] justify-self-stretch relative row-5 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="2017:4039">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="aspect-[780/3672] relative shrink-0 w-full" data-name="image 21" data-node-id="2025:3686">
            <img alt="Bramley store locator page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage21} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentMobile6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(5,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2017:4032">
      <Frame1Mobile />
      <Frame7Mobile />
      <Frame8Mobile />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="2017:4043">
        <h3 className="block leading-[1.2]">Redesigned the full Shopify store with complete creative freedom.</h3>
      </div>
      <Frame5Mobile />
    </div>
  );
}

function Frame1Mobile1() {
  return (
    <div className="bg-[#e0e0e0] col-1 gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[480px] justify-self-start overflow-clip p-[16px] relative row-2 self-start shrink-0 w-[335px]" data-node-id="2017:4045">
      <div className="aspect-[2746/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="image 13" data-node-id="2024:759">
        <img alt="Bramley for Business trade homepage design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} loading="lazy" decoding="async" />
      </div>
      <div className="aspect-[510/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="image 14" data-node-id="2024:762">
        <img alt="Bramley for Business trade homepage design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage14} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

function Frame8Mobile1() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-end overflow-clip p-[16px] relative row-3 self-start shrink-0 w-[335px]" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="2017:4047">
      <div className="h-[250px] relative shrink-0 w-[304px]" data-name="image 18" data-node-id="2024:1929">
        <img alt="Bramley for Business account dashboard, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage18} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

function ContentMobile7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2017:4044">
      <Frame1Mobile1 />
      <Frame8Mobile1 />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="2017:4049">
        <h3 className="block leading-[1.2]">Designed Bramley for Business, a separate trade site. Designed the trade account login and ordering pages. Business customers log in to a trade account and order from a basket.</h3>
      </div>
    </div>
  );
}

function Frame1Mobile2() {
  return (
    <div className="bg-[#e0e0e0] col-1 gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] justify-self-start overflow-clip p-[16px] relative row-2 self-start shrink-0 w-[654px]" data-node-id="2024:799">
      <div className="aspect-[2402/4096] col-[1/span_4] justify-self-stretch relative row-1 shrink-0" data-name="image 15" data-node-id="2024:1924">
        <img alt="Bramley for Business trade ordering page with product grid, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage15} loading="lazy" decoding="async" />
      </div>
      <div className="aspect-[2880/2240] col-[5/span_4] justify-self-stretch relative row-1 shrink-0" data-name="image 17" data-node-id="2024:1910">
        <img alt="Bramley for Business order list, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage17} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

function ContentMobile8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2024:798">
      <Frame1Mobile2 />
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="2024:804">
        <h3 className="block leading-[1.2]">{`Kept the brand's look but made the layout simpler and more practical for buyers placing repeat orders.`}</h3>
      </div>
    </div>
  );
}

function WhatIDidSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="What I did section" id="what-i-did" tabIndex={-1} data-node-id="2017:4027">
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
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="2017:4058">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.14px] w-full" data-node-id="2017:4060">
        <ul className="mb-0">
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">Keep the logo, rebuild the rest. Carrying the existing logo over kept the brand recognisable while the new visual language freshened everything around it.</span>
          </li>
        </ul>
        <p aria-hidden="true" className="leading-[1.2] mb-0 text-[14px] whitespace-pre-wrap">​</p>
        <ul className="mb-0">
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">{`Make the artwork part of the interface. The in-house illustrations aren't decoration only. They shape layouts and emails, which gives the store its handmade character.`}</span>
          </li>
        </ul>
        <p aria-hidden="true" className="leading-[1.2] mb-0 text-[14px] whitespace-pre-wrap">​</p>
        <ul className="mb-0">
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">Put reordering first. Since the audience is loyal, I focused on getting customers back to the products they already love, with subscriptions at the centre.</span>
          </li>
        </ul>
        <p aria-hidden="true" className="leading-[1.2] mb-0 text-[14px] whitespace-pre-wrap">​</p>
        <ul>
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">Give trade buyers their own site. Wholesale buyers need different things from shoppers. A separate site lets each audience get a clean, focused experience.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Row2Mobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 w-full" data-name="Row 2" data-node-id="2017:4062">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="2017:4063">
        <p className="leading-[1.2]">Why a business portal makes sense</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:4064">
        <p className="leading-[1.2]">For a brand like Bramley, a trade portal turns scattered emails and phone calls into a repeatable ordering process. It lets buyers see trade formats and pricing after login and reorder quickly. It also supports the personal, partner-style service the brand wants to keep offering businesses. The consumer store stays focused on retail customers.</p>
      </div>
    </div>
  );
}

function Row3Mobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 w-full" data-name="Row 3" data-node-id="2017:4065">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="2017:4066">
        <p className="leading-[1.2]">What makes trade design hard</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:4067">
        <p className="leading-[1.2]">{`Trade buyers are repeat, task-driven users who care about speed, accuracy and predictability more than inspiration. The designer has to keep the brand's character while making large catalogues, bulk quantities and repeat orders easy to handle. Getting that balance right is the hard part.`}</p>
      </div>
    </div>
  );
}

function ExamplesMobile() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[40px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="2017:4057">
      <Row1Mobile />
      <Row2Mobile />
      <Row3Mobile />
    </div>
  );
}

function ContentMobile9() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:4055">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="2017:4056">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Key section" id="design-approach" tabIndex={-1} data-node-id="2017:4054">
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="2017:4073">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:4074">
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">A full redesign of the Bramley Shopify store with a new look, a subscription option and matching email templates</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">A separate trade site for wholesale customers</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">{`A visual system built around the brand's own illustrations, created in close collaboration with its in-house designer`}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ExamplesMobile1() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="2017:4071">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="2017:4072">
        <h3 className="block leading-[1.2]">Outcome</h3>
      </div>
      <Row1Mobile1 />
    </div>
  );
}

function ExamplesMobile2() {
  return (
    <div className="[word-break:break-word] col-1 content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch leading-[0] relative row-3 self-start shrink-0" data-name="Examples" data-node-id="2017:4075">
      <div className="flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="2017:4076">
        <h3 className="block leading-[1.2]">Reflection</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:4077">
        <p className="leading-[1.2]">{`This project taught me how to keep a brand's handmade character while designing for conversion. Working directly with Bramley's graphic designer showed me how much stronger a brand feels when illustration and interface are designed together. Designing two sites for two different audiences also showed me that shoppers and trade buyers need different things from the same brand.`}</p>
      </div>
    </div>
  );
}

function ContentMobile10() {
  return (
    <div className="gap-x-[32px] gap-y-[64px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:4069">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="2017:4070">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">05</span>
          <span className="leading-[1.1]">{` Outcome & Reflection`}</span>
        </h2>
      </div>
      <ExamplesMobile1 />
      <ExamplesMobile2 />
    </div>
  );
}

function OutcomeSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Outcome section" id="outcome" tabIndex={-1} data-node-id="2017:4068">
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
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Legal" data-node-id="I2017:4078;35:2098">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I2017:4078;35:2100">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:4078;35:2100;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:4078;35:2100;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I2017:4078;35:2102">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:4078;35:2102;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:4078;35:2102;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextMobile() {
  return (
    <div className="content-stretch cursor-pointer flex flex-col gap-[32px] items-end justify-end relative shrink-0 w-full" data-name="Text" data-node-id="I2017:4078;35:2097">
      <LegalMobile />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I2017:4078;35:2104">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:4078;35:2104;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:4078;35:2104;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentMobile11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I2017:4078;1:227">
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
    <main className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" tabIndex={-1} data-name="Main" id="top" data-node-id="2017:3998">
      <HeroMobile />
      <IntroSectionMobile />
      <TableOfContentsMobile />
      <OverviewSectionMobile />
      <TheChallengeSectionMobile />
      <WhatIDidSectionMobile />
      <KeySectionMobile />
      <OutcomeSectionMobile />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="2017:4078">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentMobile11 />
        </div>
      </footer>
    </main>
  );
}

function MobileMobile() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-2017_3997" data-height="7837.689453125" data-name="Mobile" data-node-id="2017:3997" data-width="375">
      <MobileNavMobile />
      <MainMobile />
    </div>
  );
}

function RiLinkedinBoxFillTablet() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="I2017:3996;35:2157">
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
    <a className="content-stretch cursor-pointer flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Go to LinkedIn" data-node-id="I2017:3996;35:2156">
      <RiLinkedinBoxFillTablet />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="I2017:3996;35:2159">
        <p className="leading-[1.2] text-[13px] tracking-[-0.26px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineTablet() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="I2017:3996;35:2161">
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
    <a className="content-stretch cursor-pointer flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Send Email" data-node-id="I2017:3996;35:2160">
      <MdiEmailArrowRightOutlineTablet />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="I2017:3996;35:2163">
        <p className="leading-[1.2] text-[13px] tracking-[-0.26px]">Email</p>
      </div>
    </a>
  );
}

function TopLinksTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center justify-end min-w-px relative" data-name="Top links" data-node-id="I2017:3996;1:253">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.26px] whitespace-nowrap" data-node-id="I2017:3996;35:2154">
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
    <div className="content-stretch flex gap-[8px] items-start justify-end py-[14px] relative shrink-0 w-full" data-name="Logo" data-node-id="I2017:3996;1:251">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="I2017:3996;35:2141">
        <p className="leading-[20px]">Mark Kovacs Design</p>
      </div>
      <TopLinksTablet />
    </div>
  );
}

function LabelsTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[32px] items-center relative shrink-0 w-full" data-name="Labels" data-node-id="I2017:3996;1:257">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I2017:3996;90:467">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:3996;90:467;1:316">
            <p className="leading-[1.2]">Intro</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3996;90:467;1:317">
            <p className="leading-[1.2]">01</p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I2017:3996;90:480">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:3996;90:480;1:316">
            <p className="leading-[1.2]">About</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3996;90:480;1:317">
            <p className="leading-[1.2]">02</p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I2017:3996;90:481">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:3996;90:481;1:316">
            <p className="leading-[1.2]">Work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3996;90:481;1:317">
            <p className="leading-[1.2]">03</p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/" target="_self" data-name="Link" data-node-id="I2017:3996;90:482">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:3996;90:482;1:316">
            <p className="leading-[1.2]">Contact</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3996;90:482;1:317">
            <p className="leading-[1.2]">04</p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentsTablet() {
  return (
    <div className="content-stretch flex flex-col items-start py-[14px] relative shrink-0 w-full" data-name="Contents" data-node-id="I2017:3996;1:256">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <LabelsTablet />
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Content" data-node-id="I2017:3996;1:250">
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
    <nav aria-label="Main navigation" className="bg-white fixed left-0 right-0 top-0 z-[9999]" data-name="Navigation" data-node-id="2017:3996">
      <div className="content-stretch flex items-start relative size-full">
        <ContentTablet />
      </div>
    </nav>
  );
}

function HeroTablet() {
  return (
    <div className="h-[540px] pointer-events-none relative shrink-0 w-full" data-name="Hero" data-node-id="2017:3916">
      <img alt="Bramley Website Hero" className="absolute inset-0 max-w-none object-cover size-full" src={imgHero} fetchPriority="high" decoding="async" />
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0" />
    </div>
  );
}

function Frame13Tablet() {
  return (
    <div className="col-[6/span_3] content-stretch cursor-pointer flex flex-col gap-[12px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="2017:3920">
      <a className="relative shrink-0" data-name="Link" href="#overview" data-node-id="2017:3921">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:3921;1:316">
            <p className="leading-[1.2]">About project</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3921;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bramleyproducts.co.uk/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="2017:3922">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:3922;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3922;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function ContentTablet1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3918">
      <div className="[word-break:break-word] col-[1/span_5] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="2017:3919">
        <h1 className="block leading-[1.1]">Bramley</h1>
      </div>
      <Frame13Tablet />
    </div>
  );
}

function IntroSectionTablet() {
  return (
    <section className="relative shrink-0 w-full" data-name="Intro section" data-node-id="2017:3917">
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
    <ol className="col-[5/span_4] content-stretch flex flex-col gap-[10px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="List" data-node-id="2017:3926">
      <ContentsLink nodeId="2017:3927" className="block cursor-pointer size-full" number="01" />
      <ContentsLink nodeId="2017:3928" className="block cursor-pointer size-full" linkTitle="The Challenge" number="02" />
      <ContentsLink nodeId="2017:3929" className="block cursor-pointer size-full" linkTitle="What I did" number="03" />
      <ContentsLink nodeId="2017:3930" className="block cursor-pointer size-full" linkTitle="Key Design Decisions" number="04" />
      <ContentsLink nodeId="2017:3931" className="block cursor-pointer size-full" linkTitle="Outcome & Reflection" number="05" />
    </ol>
  );
}

function ContentTablet2() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3924">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[26px] text-black tracking-[-0.52px]" data-node-id="2017:3925">
        <h2 className="block leading-[1.2]">Contents</h2>
      </div>
      <ListTablet />
    </div>
  );
}

function TableOfContentsTablet() {
  return (
    <section aria-label="Table of contents" className="relative shrink-0 w-full" data-name="Table of contents" data-node-id="2017:3923">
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
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="2017:3935">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="2017:3936">
        <h3 className="block leading-[1.2]">A warmer, easier-to-shop store for a loyal customer base, plus a dedicated trade site</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="2017:3937">
        <p className="leading-[1.2] mb-0">Client: Bramley</p>
        <p className="leading-[1.2] mb-0">{`Industry: Bath, body & skincare`}</p>
        <p className="leading-[1.2] mb-0">Market: United Kingdom</p>
        <p className="leading-[1.2] mb-0">Platform: Shopify</p>
        <p className="leading-[1.2]">Role: UI/UX Designer</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="2017:3938">
        <p className="leading-[1.2] mb-0">Bramley is a UK bath, body and skincare brand, female-founded and independent, with products made in the British countryside. The brand has a warm, calm voice and a strong sustainability story, including refillable products and compostable refill pouches.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">Bramley asked for a full redesign of its online store, with new features and a better experience to lift conversion. The project also included a separate site for its wholesale business.</p>
      </div>
    </div>
  );
}

function ContentTablet3() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3933">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="2017:3934">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Overview section" id="overview" tabIndex={-1} data-node-id="2017:3932">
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
    <div className="col-[5/span_4] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="2017:3942">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="2017:3943">
        <p className="mb-0">
          <span className="leading-[1.2]">
            Bramley already had loyal local customers who loved the products. The challenge was to keep that loyalty and make buying easier, not to start over.
            <br aria-hidden />
          </span>
          <span className="leading-[1.2] text-black">
            <br aria-hidden />
            Keep
          </span>
          <span className="leading-[1.2]">{` the brand's warmth and handmade feel in a modern, conversion-focused store`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Make</span>
          <span className="leading-[1.2]">{` reordering favourites quick for returning customers`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2] text-black">Add</span>
          <span className="leading-[1.2]">{` a subscription option so customers choose how often products arrive`}</span>
          <span className="leading-[1.2] text-black">
            <br aria-hidden />
            <br aria-hidden />
          </span>
        </p>
        <p>
          <span className="leading-[1.2] text-black">Serve</span>
          <span className="leading-[1.2]">{` hotels, spas and other trade buyers with a site built for them`}</span>
        </p>
      </div>
    </div>
  );
}

function ContentTablet4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3940">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="2017:3941">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="The Challenge section" id="the-challenge" tabIndex={-1} data-node-id="2017:3939">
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
    <div className="col-[5/span_4] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="2017:3947">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:3948">
        <p className="leading-[1.2]">I was responsible for the UX and UI design across the entire platform, including:</p>
      </div>
    </div>
  );
}

function ContentTablet5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3945">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="2017:3946">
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
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="2017:3950">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[1251/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="image 11" data-node-id="2021:7161">
            <img alt="Bramley homepage design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage11} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[569/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="image 10" data-node-id="2021:5602">
            <img alt="Bramley homepage design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage10} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Tablet() {
  return (
    <div className="col-[6/span_3] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="2017:3953">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[1326/4096] relative shrink-0 w-full" data-name="image 12" data-node-id="2021:7310">
            <img alt="Bramley collection page with product grid, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5Tablet() {
  return (
    <div className="col-[1/span_2] h-[440px] justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="2017:3955">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[780/3672] relative shrink-0 w-full" data-name="image 21" data-node-id="2025:3685">
            <img alt="Bramley store locator page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage21} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7Tablet() {
  return (
    <div className="bg-[#e0e0e0] col-[3/span_6] h-[440px] justify-self-stretch relative row-3 self-start shrink-0" data-node-id="2017:3957">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[358/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="image 20" data-node-id="2025:3303">
            <img alt="Bramley product page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage20} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[1798/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="image 19" data-node-id="2025:3295">
            <img alt="Bramley product page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage19} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2017:3949">
      <Frame1Tablet />
      <Frame8Tablet />
      <Frame5Tablet />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="2017:3960">
        <h3 className="block leading-[1.2]">Redesigned the full Shopify store with complete creative freedom.</h3>
      </div>
      <Frame7Tablet />
    </div>
  );
}

function Frame1Tablet1() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_4] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="2017:3962">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[2746/4096] col-[1/span_3] justify-self-stretch relative row-1 self-start shrink-0" data-name="image 13" data-node-id="2024:758">
            <img alt="Bramley for Business trade homepage design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[510/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="image 14" data-node-id="2024:761">
            <img alt="Bramley for Business trade homepage design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage14} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Tablet1() {
  return (
    <div className="col-[5/span_4] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="2017:3964">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[3840/3160] relative shrink-0 w-full" data-name="image 18" data-node-id="2024:1928">
            <img alt="Bramley for Business account dashboard, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage18} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2017:3961">
      <Frame1Tablet1 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="2017:3966">
        <h3 className="block leading-[1.2]">Designed Bramley for Business, a separate trade site. Designed the trade account login and ordering pages. Business customers log in to a trade account and order from a basket.</h3>
      </div>
      <Frame8Tablet1 />
    </div>
  );
}

function Frame1Tablet2() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_8] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="2024:792">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="col-[1/span_2] h-[544px] justify-self-start relative row-1 shrink-0 w-[319px]" data-name="image 15" data-node-id="2024:1923">
            <img alt="Bramley for Business trade ordering page with product grid, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage15} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[2880/2240] col-[5/span_4] justify-self-stretch relative row-1 shrink-0" data-name="image 17" data-node-id="2024:1909">
            <img alt="Bramley for Business order list, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage17} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentTablet8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2024:791">
      <Frame1Tablet2 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[16px] text-black" data-node-id="2024:797">
        <h3 className="block leading-[1.2]">{`Kept the brand's look but made the layout simpler and more practical for buyers placing repeat orders.`}</h3>
      </div>
    </div>
  );
}

function WhatIDidSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="What I did section" id="what-i-did" tabIndex={-1} data-node-id="2017:3944">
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
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="2017:3975">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.14px] w-full" data-node-id="2017:3977">
        <ul className="mb-0">
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">Keep the logo, rebuild the rest. Carrying the existing logo over kept the brand recognisable while the new visual language freshened everything around it.</span>
          </li>
        </ul>
        <p aria-hidden="true" className="leading-[1.2] mb-0 text-[14px] whitespace-pre-wrap">​</p>
        <ul className="mb-0">
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">{`Make the artwork part of the interface. The in-house illustrations aren't decoration only. They shape layouts and emails, which gives the store its handmade character.`}</span>
          </li>
        </ul>
        <p aria-hidden="true" className="leading-[1.2] mb-0 text-[14px] whitespace-pre-wrap">​</p>
        <ul className="mb-0">
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">Put reordering first. Since the audience is loyal, I focused on getting customers back to the products they already love, with subscriptions at the centre.</span>
          </li>
        </ul>
        <p aria-hidden="true" className="leading-[1.2] mb-0 text-[14px] whitespace-pre-wrap">​</p>
        <ul>
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">Give trade buyers their own site. Wholesale buyers need different things from shoppers. A separate site lets each audience get a clean, focused experience.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Row2Tablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 w-full" data-name="Row 2" data-node-id="2017:3979">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="2017:3980">
        <p className="leading-[1.2]">Why a business portal makes sense</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:3981">
        <p className="leading-[1.2]">For a brand like Bramley, a trade portal turns scattered emails and phone calls into a repeatable ordering process. It lets buyers see trade formats and pricing after login and reorder quickly. It also supports the personal, partner-style service the brand wants to keep offering businesses. The consumer store stays focused on retail customers.</p>
      </div>
    </div>
  );
}

function Row3Tablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 w-full" data-name="Row 3" data-node-id="2017:3982">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="2017:3983">
        <p className="leading-[1.2]">What makes trade design hard</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:3984">
        <p className="leading-[1.2]">{`Trade buyers are repeat, task-driven users who care about speed, accuracy and predictability more than inspiration. The designer has to keep the brand's character while making large catalogues, bulk quantities and repeat orders easy to handle. Getting that balance right is the hard part.`}</p>
      </div>
    </div>
  );
}

function ExamplesTablet() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[40px] items-start justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Examples" data-node-id="2017:3974">
      <Row1Tablet />
      <Row2Tablet />
      <Row3Tablet />
    </div>
  );
}

function ContentTablet9() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3972">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="2017:3973">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Key section" id="design-approach" tabIndex={-1} data-node-id="2017:3971">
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="2017:3990">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:3991">
        <ul className="list-disc">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">A full redesign of the Bramley Shopify store with a new look, a subscription option and matching email templates</span>
          </li>
          <li className="mb-0 ms-[24px]">
            <span className="leading-[1.2]">A separate trade site for wholesale customers</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[1.2]">{`A visual system built around the brand's own illustrations, created in close collaboration with its in-house designer`}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ExamplesTablet1() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="2017:3988">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="2017:3989">
        <h3 className="block leading-[1.2]">Outcome</h3>
      </div>
      <Row1Tablet1 />
    </div>
  );
}

function ExamplesTablet2() {
  return (
    <div className="[word-break:break-word] col-[5/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch leading-[0] relative row-2 self-start shrink-0" data-name="Examples" data-node-id="2017:3992">
      <div className="flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="2017:3993">
        <h3 className="block leading-[1.2]">Reflection</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="2017:3994">
        <p className="leading-[1.2]">{`This project taught me how to keep a brand's handmade character while designing for conversion. Working directly with Bramley's graphic designer showed me how much stronger a brand feels when illustration and interface are designed together. Designing two sites for two different audiences also showed me that shoppers and trade buyers need different things from the same brand.`}</p>
      </div>
    </div>
  );
}

function ContentTablet10() {
  return (
    <div className="gap-x-[32px] gap-y-[64px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3986">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="2017:3987">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">05</span>
          <span className="leading-[1.1]">{` Outcome & Reflection`}</span>
        </h2>
      </div>
      <ExamplesTablet1 />
      <ExamplesTablet2 />
    </div>
  );
}

function OutcomeSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Outcome section" id="outcome" tabIndex={-1} data-node-id="2017:3985">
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
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center min-w-px relative" data-name="Legal" data-node-id="I2017:3995;35:2054">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I2017:3995;35:2056">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:3995;35:2056;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3995;35:2056;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I2017:3995;35:2058">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:3995;35:2058;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3995;35:2058;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="I2017:3995;35:2053">
      <LegalTablet />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I2017:3995;35:2060">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2017:3995;35:2060;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3995;35:2060;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentTablet11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I2017:3995;1:204">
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
    <main className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" tabIndex={-1} data-name="Main" id="top" data-node-id="2017:3915">
      <HeroTablet />
      <IntroSectionTablet />
      <TableOfContentsTablet />
      <OverviewSectionTablet />
      <TheChallengeSectionTablet />
      <WhatIDidSectionTablet />
      <KeySectionTablet />
      <OutcomeSectionTablet />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="2017:3995">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentTablet11 />
        </div>
      </footer>
    </main>
  );
}

function TabletTablet() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-2017_3914" data-height="5842" data-name="Tablet" data-node-id="2017:3914" data-width="800">
      <NavigationTablet />
      <MainTablet />
    </div>
  );
}

function LogoDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Logo" data-node-id="I2017:3832;1:236">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[32px] pr-[20px] py-[30px] relative size-full">
          <a className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black whitespace-nowrap" href="/" target="_self" data-node-id="I2017:3832;30:1772">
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
    <div className="relative shrink-0 w-full" data-name="List" data-node-id="I2017:3832;1:238">
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0 pointer-events-none" />
      <ol className="content-stretch flex flex-col gap-[12px] items-start pb-[30px] pl-[32px] pr-[20px] relative size-full">
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I2017:3832;1:239">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2017:3832;1:239;1:316">
                <p className="leading-[1.2]">Intro</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3832;1:239;1:317">
                <p className="leading-[1.2]">01</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I2017:3832;1:240">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2017:3832;1:240;1:316">
                <p className="leading-[1.2]">About</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3832;1:240;1:317">
                <p className="leading-[1.2]">02</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I2017:3832;1:241">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2017:3832;1:241;1:316">
                <p className="leading-[1.2]">Work</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3832;1:241;1:317">
                <p className="leading-[1.2]">03</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] block cursor-pointer size-full" href="/" target="_self" data-name="Link" data-node-id="I2017:3832;1:242">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2017:3832;1:242;1:316">
                <p className="leading-[1.2]">Contact</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3832;1:242;1:317">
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
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="I2017:3832;32:1858">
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
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Go to LinkedIn" data-node-id="I2017:3832;32:1857">
      <RiLinkedinBoxFillDesktop />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="I2017:3832;32:1860">
        <p className="leading-[1.2] text-[15px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineDesktop() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="I2017:3832;32:1862">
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
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Send Email" data-node-id="I2017:3832;32:1861">
      <MdiEmailArrowRightOutlineDesktop />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="I2017:3832;32:1864">
        <p className="leading-[1.2] text-[15px]">Email</p>
      </div>
    </a>
  );
}

function Frame18Desktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-node-id="I2017:3832;32:1856">
      <GoToLinkedInDesktop />
      <SendEmailDesktop />
    </div>
  );
}

function ContactDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Contact" data-node-id="I2017:3832;1:245">
      <div className="content-stretch flex flex-col gap-[24px] items-start pl-[32px] pr-[20px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I2017:3832;32:1897">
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
    <nav aria-label="Main navigation" className="bg-white shrink-0 sticky top-0 w-[250px]" data-name="Navigation" data-node-id="2017:3832">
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
    <div className="h-[540px] pointer-events-none relative shrink-0 w-full" data-name="Hero" data-node-id="2017:3834">
      <img alt="Bramley Website Hero" className="absolute inset-0 max-w-none object-cover size-full" src={imgHero} fetchPriority="high" decoding="async" />
      <div aria-hidden className="absolute border-[#0000001a] border-b border-l border-solid inset-0" />
    </div>
  );
}

function Frame13Desktop() {
  return (
    <div className="col-[7/span_2] content-stretch cursor-pointer flex flex-col gap-[12px] items-start justify-center justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="2017:3838">
      <a className="relative shrink-0" data-name="Link" href="#overview" data-node-id="2017:3839">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2017:3839;1:316">
            <p className="leading-[1.2]">About project</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3839;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bramleyproducts.co.uk/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="2017:3840">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2017:3840;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3840;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function ContentDesktop() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3836">
      <div className="[word-break:break-word] col-[1/span_5] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="2017:3837">
        <h1 className="block leading-[1.1]">Bramley</h1>
      </div>
      <Frame13Desktop />
    </div>
  );
}

function IntroSectionDesktop() {
  return (
    <section className="relative shrink-0 w-full" data-name="Intro section" data-node-id="2017:3835">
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
    <ol className="col-[5/span_4] content-stretch flex flex-col gap-[10px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="List" data-node-id="2017:3843">
      <ContentsLink nodeId="2017:3844" className="block cursor-pointer size-full" number="01" />
      <ContentsLink nodeId="2017:3845" className="block cursor-pointer size-full" linkTitle="The Challenge" number="02" />
      <ContentsLink nodeId="2017:3846" className="block cursor-pointer size-full" linkTitle="What I did" number="03" />
      <ContentsLink nodeId="2017:3847" className="block cursor-pointer size-full" linkTitle="Key Design Decisions" number="04" />
      <ContentsLink nodeId="2017:3848" className="block cursor-pointer size-full" linkTitle="Outcome & Reflection" number="05" />
    </ol>
  );
}

function ContentDesktop1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3842">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[30px] text-black tracking-[-0.6px]" data-node-id="2017:3849">
        <h2 className="block leading-[1.2]">Contents</h2>
      </div>
      <ListDesktop1 />
    </div>
  );
}

function TableOfContentsDesktop() {
  return (
    <section aria-label="Table of contents" className="relative shrink-0 w-full" data-name="Table of contents" data-node-id="2017:3841">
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
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[24px] items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="2017:3853">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="2017:3854">
        <h3 className="block leading-[1.2]">A warmer, easier-to-shop store for a loyal customer base, plus a dedicated trade site</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="2017:3855">
        <p className="leading-[1.2] mb-0">Client: Bramley</p>
        <p className="leading-[1.2] mb-0">{`Industry: Bath, body & skincare`}</p>
        <p className="leading-[1.2] mb-0">Market: United Kingdom</p>
        <p className="leading-[1.2] mb-0">Platform: Shopify</p>
        <p className="leading-[1.2]">Role: UI/UX Designer</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full whitespace-pre-wrap" data-node-id="2017:3856">
        <p className="leading-[1.2] mb-0">Bramley is a UK bath, body and skincare brand, female-founded and independent, with products made in the British countryside. The brand has a warm, calm voice and a strong sustainability story, including refillable products and compostable refill pouches.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">Bramley asked for a full redesign of its online store, with new features and a better experience to lift conversion. The project also included a separate site for its wholesale business.</p>
      </div>
    </div>
  );
}

function ContentDesktop2() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3851">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="2017:3852">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Overview section" id="overview" tabIndex={-1} data-node-id="2017:3850">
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
    <div className="col-[5/span_4] content-stretch flex flex-col items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="2017:3860">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-black tracking-[-0.18px] w-full whitespace-pre-wrap" data-node-id="2017:3861">
        <p className="mb-0">
          <span className="leading-[1.2] text-[#575757]">
            Bramley already had loyal local customers who loved the products. The challenge was to keep that loyalty and make buying easier, not to start over.
            <br aria-hidden />
          </span>
          <span className="leading-[1.2]">
            <br aria-hidden />
            Keep
          </span>
          <span className="leading-[1.2] text-[#575757]">{` the brand's warmth and handmade feel in a modern, conversion-focused store`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2]">Make</span>
          <span className="leading-[1.2] text-[#575757]">{` reordering favourites quick for returning customers`}</span>
        </p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="mb-0">
          <span className="leading-[1.2]">Add</span>
          <span className="leading-[1.2] text-[#575757]">{` a subscription option so customers choose how often products arrive`}</span>
          <span className="leading-[1.2]">
            <br aria-hidden />
            <br aria-hidden />
          </span>
        </p>
        <p>
          <span className="leading-[1.2]">Serve</span>
          <span className="leading-[1.2] text-[#575757]">{` hotels, spas and other trade buyers with a site built for them`}</span>
        </p>
      </div>
    </div>
  );
}

function ContentDesktop3() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3858">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="2017:3859">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="The Challenge section" id="the-challenge" tabIndex={-1} data-node-id="2017:3857">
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
    <div className="col-[5/span_4] content-stretch flex flex-col items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Block" data-node-id="2017:3865">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="2017:3866">
        <p className="leading-[1.2]">I was responsible for the UX and UI design across the entire platform, including:</p>
      </div>
    </div>
  );
}

function ContentDesktop4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3863">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="2017:3864">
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
    <div className="bg-[#e0e0e0] col-[1/span_5] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="2017:3868">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[1251/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="image 11" data-node-id="2021:7158">
            <img alt="Bramley homepage design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage11} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[569/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="image 10" data-node-id="2021:5599">
            <img alt="Bramley homepage design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage10} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5Desktop() {
  return (
    <div className="col-[1/span_2] h-[480px] justify-self-stretch relative row-3 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="2017:3871">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[780/3672] relative shrink-0 w-full" data-name="image 21" data-node-id="2025:3681">
            <img alt="Bramley store locator page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage21} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7Desktop() {
  return (
    <div className="bg-[#e0e0e0] col-[3/span_6] h-[480px] justify-self-stretch relative row-3 self-start shrink-0" data-node-id="2017:3873">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[1798/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="image 19" data-node-id="2025:3291">
            <img alt="Bramley product page design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage19} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[358/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="image 20" data-node-id="2025:3299">
            <img alt="Bramley product page design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage20} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Desktop() {
  return (
    <div className="col-[6/span_3] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="2017:3876">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[1326/4096] relative shrink-0 w-full" data-name="image 12" data-node-id="2021:7307">
            <img alt="Bramley collection page with product grid, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2017:3867">
      <Frame1Desktop />
      <Frame5Desktop />
      <Frame7Desktop />
      <Frame8Desktop />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="2017:3878">
        <h3 className="block leading-[1.2]">Redesigned the full Shopify store with complete creative freedom.</h3>
      </div>
    </div>
  );
}

function Frame1Desktop1() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_4] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="2017:3880">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[2746/4096] col-[1/span_3] justify-self-stretch relative row-1 shrink-0" data-name="image 13" data-node-id="2024:754">
            <img alt="Bramley for Business trade homepage design, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[510/4096] col-4 justify-self-stretch relative row-1 shrink-0" data-name="image 14" data-node-id="2024:760">
            <img alt="Bramley for Business trade homepage design, mobile" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage14} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8Desktop1() {
  return (
    <div className="col-[5/span_4] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 224, 224) 0%, rgb(224, 224, 224) 100%), linear-gradient(90deg, rgb(255, 252, 247) 0%, rgb(255, 252, 247) 100%)" }} data-node-id="2017:3882">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
          <div className="aspect-[3840/3160] relative shrink-0 w-full" data-name="image 18" data-node-id="2024:1925">
            <img alt="Bramley for Business account dashboard, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage18} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2017:3879">
      <Frame1Desktop1 />
      <Frame8Desktop1 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="2017:3884">
        <h3 className="block leading-[1.2]">Designed Bramley for Business, a separate trade site. Designed the trade account login and ordering pages. Business customers log in to a trade account and order from a basket.</h3>
      </div>
    </div>
  );
}

function Frame1Desktop2() {
  return (
    <div className="bg-[#e0e0e0] col-[1/span_8] h-[480px] justify-self-stretch relative row-2 self-start shrink-0" data-node-id="2024:785">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] p-[32px] relative size-full">
          <div className="aspect-[2402/4096] col-[1/span_4] justify-self-stretch relative row-1 shrink-0" data-name="image 15" data-node-id="2024:1919">
            <img alt="Bramley for Business trade ordering page with product grid, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage15} loading="lazy" decoding="async" />
          </div>
          <div className="aspect-[2880/2240] col-[5/span_4] justify-self-stretch relative row-1 shrink-0" data-name="image 17" data-node-id="2024:1908">
            <img alt="Bramley for Business order list, desktop" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage17} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentDesktop7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[40px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2024:784">
      <Frame1Desktop2 />
      <div className="[word-break:break-word] col-[1/span_8] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[18px] text-black tracking-[-0.18px]" data-node-id="2024:790">
        <h3 className="block leading-[1.2]">{`Kept the brand's look but made the layout simpler and more practical for buyers placing repeat orders.`}</h3>
      </div>
    </div>
  );
}

function WhatIDidSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="What I did section" id="what-i-did" tabIndex={-1} data-node-id="2017:3862">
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
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="2017:3893">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.14px] w-full" data-node-id="2017:3895">
        <ul className="mb-0">
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">Keep the logo, rebuild the rest. Carrying the existing logo over kept the brand recognisable while the new visual language freshened everything around it.</span>
          </li>
        </ul>
        <p aria-hidden="true" className="leading-[1.2] mb-0 text-[14px] whitespace-pre-wrap">​</p>
        <ul className="mb-0">
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">{`Make the artwork part of the interface. The in-house illustrations aren't decoration only. They shape layouts and emails, which gives the store its handmade character.`}</span>
          </li>
        </ul>
        <p aria-hidden="true" className="leading-[1.2] mb-0 text-[14px] whitespace-pre-wrap">​</p>
        <ul className="mb-0">
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">Put reordering first. Since the audience is loyal, I focused on getting customers back to the products they already love, with subscriptions at the centre.</span>
          </li>
        </ul>
        <p aria-hidden="true" className="leading-[1.2] mb-0 text-[14px] whitespace-pre-wrap">​</p>
        <ul>
          <li className="list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
            <span className="[word-break:break-word] font-['Rethink_Sans:Bold',sans-serif] font-bold leading-[1.2] text-[#575757] text-[14px] tracking-[-0.14px]">Give trade buyers their own site. Wholesale buyers need different things from shoppers. A separate site lets each audience get a clean, focused experience.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Row2Desktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 w-full" data-name="Row 2" data-node-id="2017:3897">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="2017:3898">
        <p className="leading-[1.2]">Why a business portal makes sense</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 pr-px text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="2017:3899">
        <p className="leading-[1.2]">For a brand like Bramley, a trade portal turns scattered emails and phone calls into a repeatable ordering process. It lets buyers see trade formats and pricing after login and reorder quickly. It also supports the personal, partner-style service the brand wants to keep offering businesses. The consumer store stays focused on retail customers.</p>
      </div>
    </div>
  );
}

function Row3Desktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 w-full" data-name="Row 3" data-node-id="2017:3900">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="2017:3901">
        <p className="leading-[1.2]">What makes trade design hard</p>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="2017:3902">
        <p className="leading-[1.2]">{`Trade buyers are repeat, task-driven users who care about speed, accuracy and predictability more than inspiration. The designer has to keep the brand's character while making large catalogues, bulk quantities and repeat orders easy to handle. Getting that balance right is the hard part.`}</p>
      </div>
    </div>
  );
}

function ExamplesDesktop() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[40px] items-start justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="Examples" data-node-id="2017:3892">
      <Row1Desktop />
      <Row2Desktop />
      <Row3Desktop />
    </div>
  );
}

function ContentDesktop8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3890">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="2017:3891">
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
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Key section" id="design-approach" tabIndex={-1} data-node-id="2017:3889">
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row 1" data-node-id="2017:3908">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="2017:3909">
        <ul className="list-disc">
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">A full redesign of the Bramley Shopify store with a new look, a subscription option and matching email templates</span>
          </li>
          <li className="mb-0 ms-[27px]">
            <span className="leading-[1.2]">A separate trade site for wholesale customers</span>
          </li>
          <li className="ms-[27px]">
            <span className="leading-[1.2]">{`A visual system built around the brand's own illustrations, created in close collaboration with its in-house designer`}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function ExamplesDesktop1() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch relative row-2 self-start shrink-0" data-name="Examples" data-node-id="2017:3906">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="2017:3907">
        <h3 className="block leading-[1.2]">Outcome</h3>
      </div>
      <Row1Desktop1 />
    </div>
  );
}

function ExamplesDesktop2() {
  return (
    <div className="[word-break:break-word] col-[5/span_4] content-stretch flex flex-col gap-[32px] items-start justify-center justify-self-stretch leading-[0] relative row-2 self-start shrink-0" data-name="Examples" data-node-id="2017:3910">
      <div className="flex flex-col font-['Rethink_Sans:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[22px] text-black tracking-[-0.22px] w-full" data-node-id="2017:3911">
        <h3 className="block leading-[1.2]">Reflection</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="2017:3912">
        <p className="leading-[1.2]">{`This project taught me how to keep a brand's handmade character while designing for conversion. Working directly with Bramley's graphic designer showed me how much stronger a brand feels when illustration and interface are designed together. Designing two sites for two different audiences also showed me that shoppers and trade buyers need different things from the same brand.`}</p>
      </div>
    </div>
  );
}

function ContentDesktop9() {
  return (
    <div className="gap-x-[32px] gap-y-[64px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="2017:3904">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="2017:3905">
        <h2>
          <span className="leading-[1.1] text-[#f44e00]">05</span>
          <span className="leading-[1.1]">{` Outcome & Reflection`}</span>
        </h2>
      </div>
      <ExamplesDesktop1 />
      <ExamplesDesktop2 />
    </div>
  );
}

function OutcomeSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Outcome section" id="outcome" tabIndex={-1} data-node-id="2017:3903">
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
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center min-w-px relative" data-name="Legal" data-node-id="I2017:3913;1:183">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I2017:3913;35:1997">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2017:3913;35:1997;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3913;35:1997;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I2017:3913;35:2012">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2017:3913;35:2012;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3913;35:2012;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="I2017:3913;1:182">
      <LegalDesktop />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I2017:3913;110:541">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2017:3913;110:541;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2017:3913;110:541;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentDesktop10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I2017:3913;1:181">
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
    <main className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative self-stretch" tabIndex={-1} data-name="Main" id="top" data-node-id="2017:3833">
      <HeroDesktop />
      <IntroSectionDesktop />
      <TableOfContentsDesktop />
      <OverviewSectionDesktop />
      <TheChallengeSectionDesktop />
      <WhatIDidSectionDesktop />
      <KeySectionDesktop />
      <OutcomeSectionDesktop />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="2017:3913">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentDesktop10 />
        </div>
      </footer>
    </main>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-white content-stretch flex items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-2017_3831" data-height="6192" data-name="Desktop" data-node-id="2017:3831" data-width="1280">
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
