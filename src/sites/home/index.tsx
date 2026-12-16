import MobileNavigation from "../MobileNavigation";
import { useActiveBreakpoint } from "./breakpoint";
const imgFrame277 = "/assets/3e6c69901b9d9dd38460decf6cead327fc0855b8.avif";
const imgImage1 = "/assets/29979abe0185189e57743cece393f2106caea349.avif";
const imgFrame278 = "/assets/11bccda1325b415000b108c94374eec917aa01e0.avif";
const imgImage2 = "/assets/e17c363f621751e16c1ecca8fae0da161965b5d8.avif";
const imgFrame279 = "/assets/b9f3bba9d6e02e58452a6f4d7bfb60a28f41f31e.avif";
const imgImage3 = "/assets/ddfac357868fd2b5dedb4b728f73c5a54daa4313.avif";

function ContentMobile() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="111:450">
      <div className="col-1 h-[54px] relative row-1 shrink-0 w-[201px]" data-name="Vector" data-node-id="110:569">
        <img alt="MKD 01" className="absolute block inset-0" width={201} height={54} src="/assets/50693248d1cc576139e8d15192d3300925f78bee.svg" />
      </div>
    </div>
  );
}

function HeroMobile() {
  return (
    <div className="bg-[#faf9f6] h-[292px] relative shrink-0 w-full" data-name="Hero" data-node-id="1:953">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-end px-[20px] py-[32px] relative size-full">
          <ContentMobile />
        </div>
      </div>
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function ContentMobile1() {
  return (
    <div className="[word-break:break-word] font-['Rethink_Sans:Medium',sans-serif] font-medium gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 text-black w-full" data-name="Content" data-node-id="1:956">
      <div className="col-1 flex flex-col justify-center justify-self-stretch relative row-2 self-start shrink-0 text-[24px] tracking-[-0.48px]" data-node-id="1:644">
        <p className="leading-[1.2]">I’m a UI designer who enjoys creating elegant, user-focused interfaces that feel both purposeful and refined.</p>
      </div>
      <div className="col-1 flex flex-col justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[30px] tracking-[-0.3px]" data-node-id="5:163">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">01</span>
          <span className="leading-[1.1]">{`  Intro`}</span>
        </h2>
      </div>
    </div>
  );
}

function IntroSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Intro Section" id="intro" tabIndex={-1} data-appear="0" data-node-id="1:955">
      <div className="content-stretch flex flex-col items-start pb-[80px] pt-[32px] px-[20px] relative size-full">
        <ContentMobile1 />
      </div>
    </section>
  );
}

function Frame280Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-node-id="100:572">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="100:565">
        <h3 className="block leading-[1.2]">How I can help</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="100:560">
        <p className="leading-[1.2]">I design thoughtful, scalable interfaces that support both user needs and business goals. From shaping visual identity and component systems to refining complex user journeys, I help teams turn ideas into polished digital products across web and mobile.</p>
      </div>
    </div>
  );
}

function Frame279Mobile() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[32px] items-center justify-center justify-self-stretch relative row-2 self-start shrink-0" data-node-id="100:555">
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="70:786">
        <p className="leading-[1.2] mb-0">I’m Mark, a UI designer from Hungary with 5 years of experience designing and building digital interfaces. I’ve mainly worked on custom ecommerce websites and membership-based platforms, and I also design a wide range of other interfaces with a focus on clarity, usability, and visual consistency.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">With a background in frontend development, I understand how design translates into code, which helps me collaborate effectively with developers and create production-ready UI systems.</p>
      </div>
      <Frame280Mobile />
    </div>
  );
}

function ContentMobile2() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="70:765">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[30px] text-black tracking-[-0.3px]" data-node-id="70:767">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">02</span>
          <span className="leading-[1.1]">{`  About`}</span>
        </h2>
      </div>
      <Frame279Mobile />
    </div>
  );
}

function AboutSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="About Section" id="about" tabIndex={-1} data-node-id="70:764">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pb-[80px] pt-[32px] px-[20px] relative size-full">
        <ContentMobile2 />
      </div>
    </section>
  );
}

function ContentMobile3() {
  return (
    <div className="[word-break:break-word] font-['Rethink_Sans:Medium',sans-serif] font-medium gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="70:796">
      <div className="col-1 flex flex-col justify-center justify-self-start relative row-1 self-start shrink-0 text-[30px] text-black tracking-[-0.3px] w-[335px]" data-node-id="70:797">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">03</span>
          <span className="leading-[1.1]">{`  Work`}</span>
        </h2>
      </div>
      <div className="col-[1/span_4] flex flex-col justify-center justify-self-stretch relative row-2 self-stretch shrink-0 text-[#575757] text-[16px]" data-node-id="70:798">
        <p className="leading-[1.2]">A selection of projects showcasing my approach to UI design, problem-solving, and creating clear, consistent digital experiences</p>
      </div>
    </div>
  );
}

function Image1Mobile() {
  return (
    <div className="aspect-[467/295.36260986328125] pointer-events-none relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-full" data-name="Image 1" data-node-id="70:834">
      <div className="absolute inset-0 overflow-hidden rounded-tl-[2px] rounded-tr-[2px]">
        <img alt="Ormonde Jayne Figma Mockup" className="absolute h-[153.94%] left-0 max-w-none top-[-3.51%] w-full" src={imgImage1} loading="lazy" decoding="async" />
      </div>
      <div aria-hidden className="absolute border border-[#2d2d2d33] border-solid inset-[-1px] rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_2px_25px_0px_#10101033]" />
    </div>
  );
}

function Frame277Mobile() {
  return (
    <a className="aspect-[335/203.39886474609375] col-[1/span_4] cursor-pointer justify-self-stretch relative row-1 shrink-0" href="/ormondejayne" target="_self" aria-label="View the Ormonde Jayne case study" data-node-id="91:1074">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame277} loading="lazy" decoding="async" />
        <div className="absolute bg-[#0000001a] inset-0" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[24px] px-[24px] relative size-full">
          <Image1Mobile />
        </div>
      </div>
    </a>
  );
}

function TagMobile() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:886">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:887">
        <p className="leading-[1.2]">ecommerce</p>
      </div>
    </li>
  );
}

function TagMobile1() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:888">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:889">
        <p className="leading-[1.2]">ui design</p>
      </div>
    </li>
  );
}

function TagMobile2() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:890">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:891">
        <p className="leading-[1.2]">shopify</p>
      </div>
    </li>
  );
}

function TagMobile3() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:892">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:893">
        <p className="leading-[1.2]">website design</p>
      </div>
    </li>
  );
}

function ListMobile() {
  return (
    <ul className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="List" data-node-id="70:885">
      <TagMobile />
      <TagMobile1 />
      <TagMobile2 />
      <TagMobile3 />
    </ul>
  );
}

function DescriptionMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Description" data-node-id="70:882">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[24px] text-black tracking-[-0.48px] w-full" data-node-id="70:883">
        <p className="leading-[1.2]">Ormonde Jayne</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="70:884">
        <p className="leading-[1.2]">A full ecommerce website redesign for Ormonde Jayne, a London-based niche perfume house, focused on modernising the UI, improving usability, and strengthening conversion through clearer storytelling and premium design.</p>
      </div>
      <ListMobile />
    </div>
  );
}

function ActionsMobile() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-name="Actions" data-node-id="111:499">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/ormondejayne" target="_self" data-name="Link" data-node-id="70:894">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I70:894;1:316">
            <p className="leading-[1.2]">View work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I70:894;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.ormondejayne.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="111:490">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I111:490;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I111:490;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function Frame276Mobile() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-node-id="70:881">
      <DescriptionMobile />
      <ActionsMobile />
    </div>
  );
}

function ContentMobile4() {
  return (
    <div className="gap-x-[32px] gap-y-[24px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[32px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="70:818">
      <Frame277Mobile />
      <Frame276Mobile />
    </div>
  );
}

function Image1Mobile1() {
  return (
    <div className="aspect-[467/295.36260986328125] pointer-events-none relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-full" data-name="Image 1" data-node-id="92:1591">
      <div className="absolute inset-0 overflow-hidden rounded-tl-[2px] rounded-tr-[2px]">
        <img alt="BMW Figma Mockup" className="absolute h-[193.2%] left-0 max-w-none top-[0.01%] w-full" src={imgImage2} loading="lazy" decoding="async" />
      </div>
      <div aria-hidden className="absolute border border-[#2d2d2d33] border-solid inset-[-1px] rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_2px_25px_0px_#10101033]" />
    </div>
  );
}

function Frame278Mobile() {
  return (
    <a className="aspect-[467/286.8846435546875] col-[1/span_4] cursor-pointer justify-self-stretch relative row-1 shrink-0" href="/bmwexcellenceclub" target="_self" aria-label="View the BMW Excellence Club case study" data-node-id="92:1590">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame278} loading="lazy" decoding="async" />
        <div className="absolute bg-[#0000001a] inset-0" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[24px] px-[24px] relative size-full">
          <Image1Mobile1 />
        </div>
      </div>
    </a>
  );
}

function TagMobile4() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:938">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:939">
        <p className="leading-[1.2]">premium lifestyle</p>
      </div>
    </li>
  );
}

function TagMobile5() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:940">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:941">
        <p className="leading-[1.2]">UI/UX design</p>
      </div>
    </li>
  );
}

function TagMobile6() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:942">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:943">
        <p className="leading-[1.2]">custom platform</p>
      </div>
    </li>
  );
}

function TagMobile7() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:944">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:945">
        <p className="leading-[1.2]">enterprise</p>
      </div>
    </li>
  );
}

function ListMobile1() {
  return (
    <ul className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="List" data-node-id="70:937">
      <TagMobile4 />
      <TagMobile5 />
      <TagMobile6 />
      <TagMobile7 />
    </ul>
  );
}

function DescriptionMobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Description" data-node-id="70:934">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[24px] text-black tracking-[-0.48px] w-full" data-node-id="70:935">
        <p className="leading-[1.2]">BMW Excellence Club</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="70:936">
        <p className="leading-[1.2]">UX/UI design for BMW Excellence Club, an invite-only lifestyle platform for premium BMW owners, focused on clarity, usability, and absolute consistency with BMW’s global design system.</p>
      </div>
      <ListMobile1 />
    </div>
  );
}

function ActionsMobile1() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-name="Actions" data-node-id="111:517">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/bmwexcellenceclub" target="_self" data-name="Link" data-node-id="70:946">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I70:946;1:316">
            <p className="leading-[1.2]">View work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I70:946;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bmwexcellenceclub.co.za" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="111:508">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I111:508;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I111:508;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function Frame276Mobile1() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-node-id="70:933">
      <DescriptionMobile1 />
      <ActionsMobile1 />
    </div>
  );
}

function ContentMobile5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[32px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="70:931">
      <Frame278Mobile />
      <Frame276Mobile1 />
    </div>
  );
}

function Image1Mobile2() {
  return (
    <div className="aspect-[467/295.36260986328125] pointer-events-none relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-full" data-name="Image 1" data-node-id="2027:675">
      <div className="absolute inset-0 overflow-hidden rounded-tl-[2px] rounded-tr-[2px]">
        <img alt="Bramley Figma Mockup" className="absolute h-[267.61%] left-0 max-w-none top-0 w-full" src={imgImage3} loading="lazy" decoding="async" />
      </div>
      <div aria-hidden className="absolute border border-[#2d2d2d33] border-solid inset-[-1px] rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_2px_25px_0px_#10101033]" />
    </div>
  );
}

function Frame278Mobile1() {
  return (
    <a className="aspect-[467/286.8846435546875] col-[1/span_4] cursor-pointer justify-self-stretch relative row-1 shrink-0" href="/bramley" target="_self" aria-label="View the Bramley case study" data-node-id="2027:674">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame279} loading="lazy" decoding="async" />
        <div className="absolute bg-[#0000001a] inset-0" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[24px] px-[24px] relative size-full">
          <Image1Mobile2 />
        </div>
      </div>
    </a>
  );
}

function TagMobile8() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:832">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:833">
        <p className="leading-[1.2]">website design</p>
      </div>
    </li>
  );
}

function TagMobile9() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:836">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:837">
        <p className="leading-[1.2]">ecommerce</p>
      </div>
    </li>
  );
}

function TagMobile10() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:683">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:684">
        <p className="leading-[1.2]">UI/UX design</p>
      </div>
    </li>
  );
}

function TagMobile11() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:834">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:835">
        <p className="leading-[1.2]">shopify</p>
      </div>
    </li>
  );
}

function TagMobile12() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:1438">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:1439">
        <p className="leading-[1.2]">subscriptions</p>
      </div>
    </li>
  );
}

function TagMobile13() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:1449">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:1450">
        <p className="leading-[1.2]">b2b</p>
      </div>
    </li>
  );
}

function ListMobile2() {
  return (
    <ul className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="List" data-node-id="2027:680">
      <TagMobile8 />
      <TagMobile9 />
      <TagMobile10 />
      <TagMobile11 />
      <TagMobile12 />
      <TagMobile13 />
    </ul>
  );
}

function DescriptionMobile2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Description" data-node-id="2027:677">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[24px] text-black tracking-[-0.48px] w-full" data-node-id="2027:678">
        <p className="leading-[1.2]">Bramley</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="2027:679">
        <p className="leading-[1.2]">{`UX/UI design for Bramley, a UK skincare brand, covering a Shopify store redesign, a subscription flow and a separate wholesale site, built around the brand's own illustrations.`}</p>
      </div>
      <ListMobile2 />
    </div>
  );
}

function ActionsMobile2() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-name="Actions" data-node-id="2027:689">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/bramley" target="_self" data-name="Link" data-node-id="2027:690">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2027:690;1:316">
            <p className="leading-[1.2]">View work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2027:690;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bramleyproducts.co.uk/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="2027:691">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2027:691;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2027:691;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function Frame276Mobile2() {
  return (
    <div className="col-[1/span_4] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-2 self-stretch shrink-0" data-node-id="2027:676">
      <DescriptionMobile2 />
      <ActionsMobile2 />
    </div>
  );
}

function ContentMobile6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] pt-[32px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2027:673">
      <Frame278Mobile1 />
      <Frame276Mobile2 />
    </div>
  );
}

function WorkSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Work Section" id="work" tabIndex={-1} data-node-id="70:795">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[32px] items-start pb-[80px] pt-[32px] px-[20px] relative size-full">
        <ContentMobile3 />
        <ContentMobile4 />
        <ContentMobile5 />
        <ContentMobile6 />
      </div>
    </section>
  );
}

function RiLinkedinBoxFillMobile() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="70:1237">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="ri:linkedin-box-fill">
          <path d="M15.28 15.2825H13.0592V11.8017C13.0592 10.9717 13.0425 9.90333 11.9008 9.90333C10.7433 9.90333 10.5667 10.8067 10.5667 11.7408V15.2825H8.345V8.125H10.4783V9.1H10.5075C10.8058 8.53833 11.5308 7.94417 12.6142 7.94417C14.8642 7.94417 15.2808 9.42583 15.2808 11.3542L15.28 15.2825ZM5.83667 7.14583C5.66713 7.14605 5.49922 7.11281 5.34255 7.04801C5.18589 6.9832 5.04356 6.88812 4.92371 6.7682C4.80387 6.64828 4.70888 6.50588 4.64418 6.34918C4.57947 6.19247 4.54634 6.02454 4.54667 5.855C4.54683 5.59986 4.62265 5.3505 4.76453 5.13846C4.90642 4.92641 5.108 4.76119 5.34377 4.66371C5.57955 4.56623 5.83895 4.54085 6.08915 4.59078C6.33935 4.64072 6.56913 4.76373 6.74942 4.94426C6.92972 5.12478 7.05243 5.35472 7.10204 5.60498C7.15166 5.85525 7.12594 6.11461 7.02815 6.35026C6.93036 6.58592 6.76489 6.78728 6.55266 6.92889C6.34043 7.0705 6.09097 7.146 5.83583 7.14583M6.94917 15.2825H4.7225V8.125H6.95L6.94917 15.2825ZM16.3917 2.5H3.60833C2.995 2.5 2.5 2.98333 2.5 3.58083V16.4192C2.5 17.0167 2.995 17.5 3.60667 17.5H16.3892C17 17.5 17.5 17.0167 17.5 16.4192V3.58083C17.5 2.98417 17 2.5 16.3883 2.5H16.3917Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame16Mobile() {
  return (
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-node-id="70:1236">
      <RiLinkedinBoxFillMobile />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="70:1239">
        <p className="leading-[1.2] text-[13px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineMobile() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="70:1241">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="mdi:email-arrow-right-outline">
          <path d="M10.8333 15.8333C10.8333 15.55 10.8667 15.275 10.9083 15H3.33333V6.66667L10 10.8333L16.6667 6.66667V10.9083C17.2667 11.0083 17.825 11.2167 18.3333 11.5083V5C18.3333 4.08333 17.5833 3.33333 16.6667 3.33333H3.33333C2.41667 3.33333 1.66667 4.08333 1.66667 5V15C1.66667 15.9167 2.41667 16.6667 3.33333 16.6667H10.9083C10.8667 16.3917 10.8333 16.1167 10.8333 15.8333ZM16.6667 5L10 9.16667L3.33333 5H16.6667ZM16.6667 18.3333V16.6667H13.3333V15H16.6667V13.3333L19.1667 15.8333L16.6667 18.3333Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame17Mobile() {
  return (
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-node-id="70:1240">
      <MdiEmailArrowRightOutlineMobile />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="70:1243">
        <p className="leading-[1.2] text-[13px]">Email</p>
      </div>
    </a>
  );
}

function Frame18Mobile() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-node-id="70:1235">
      <Frame16Mobile />
      <Frame17Mobile />
    </div>
  );
}

function ContactMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Contact" data-node-id="70:1233">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.26px] whitespace-nowrap" data-node-id="70:1234">
        <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid leading-[1.2] text-[13px] underline" href="https://drive.google.com/file/d/1gxKf3G2r5M1Ht1gj73WjIMpVmp8fsC3L/view?usp=sharing" target="_blank" rel="noopener noreferrer">
          Download my CV
        <span className="sr-only"> (opens in new tab)</span></a>
      </div>
      <Frame18Mobile />
    </div>
  );
}

function ContentMobile8() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[32px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Content" data-node-id="70:1231">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="70:1232">
        <p className="leading-[1.2] mb-0">I’m currently open to new UI design opportunities and excited to take on new challenges.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">If you think my experience could be a good fit for your team, don’t hesitate to contact me via email or message me on LinkedIn.</p>
      </div>
      <ContactMobile />
    </div>
  );
}

function ContentMobile7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="70:1174">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-start leading-[0] relative row-1 self-start shrink-0 text-[30px] text-black tracking-[-0.3px] w-[335px]" data-node-id="70:1175">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">04</span>
          <span className="leading-[1.1]">{`  Contact`}</span>
        </h2>
      </div>
      <ContentMobile8 />
    </div>
  );
}

function ContactSectionMobile() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Contact Section" id="contact" tabIndex={-1} data-node-id="70:1173">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[32px] px-[20px] relative size-full">
          <ContentMobile7 />
        </div>
      </div>
    </section>
  );
}

function LegalMobile() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Legal" data-node-id="I1:1263;35:2098">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I1:1263;35:2100">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:1263;35:2100;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:1263;35:2100;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I1:1263;35:2102">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:1263;35:2102;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:1263;35:2102;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextMobile() {
  return (
    <div className="content-stretch cursor-pointer flex flex-col gap-[32px] items-end justify-end relative shrink-0 w-full" data-name="Text" data-node-id="I1:1263;35:2097">
      <LegalMobile />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I1:1263;35:2104">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:1263;35:2104;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:1263;35:2104;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentMobile9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I1:1263;1:227">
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
    <main className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" tabIndex={-1} data-name="Main" id="top" data-node-id="1:954">
      <h1 className="sr-only">Mark Kovacs Design</h1>
      <HeroMobile />
      <IntroSectionMobile />
      <AboutSectionMobile />
      <WorkSectionMobile />
      <ContactSectionMobile />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="1:1263">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentMobile9 />
        </div>
      </footer>
    </main>
  );
}

function MobileNavMobile() {
  return <MobileNavigation nodeId="1:1264" className="absolute bg-white left-0 right-0 top-0" home />;
}

function MobileMobile() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-1_951" data-height="3592.9892578125" data-name="Mobile" data-node-id="1:951" data-width="375">
      <MobileNavMobile />
      <MainMobile />
    </div>
  );
}

function RiLinkedinBoxFillTablet() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="I1:950;35:2157">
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
    <a className="content-stretch cursor-pointer flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Go to LinkedIn" data-node-id="I1:950;35:2156">
      <RiLinkedinBoxFillTablet />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="I1:950;35:2159">
        <p className="leading-[1.2] text-[13px] tracking-[-0.26px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineTablet() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="I1:950;35:2161">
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
    <a className="content-stretch cursor-pointer flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Send Email" data-node-id="I1:950;35:2160">
      <MdiEmailArrowRightOutlineTablet />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="I1:950;35:2163">
        <p className="leading-[1.2] text-[13px] tracking-[-0.26px]">Email</p>
      </div>
    </a>
  );
}

function TopLinksTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center justify-end min-w-px relative" data-name="Top links" data-node-id="I1:950;1:253">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.26px] whitespace-nowrap" data-node-id="I1:950;35:2154">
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
    <div className="content-stretch flex gap-[8px] items-start justify-end py-[14px] relative shrink-0 w-full" data-name="Logo" data-node-id="I1:950;1:251">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="I1:950;35:2141">
        <p className="leading-[20px]">Mark Kovacs Design</p>
      </div>
      <TopLinksTablet />
    </div>
  );
}

function LabelsTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[32px] items-center relative shrink-0 w-full" data-name="Labels" data-node-id="I1:950;1:257">
      <a className="relative shrink-0" data-name="Link" href="#intro" data-node-id="I1:950;90:467">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:950;90:467;1:316">
            <p className="leading-[1.2]">Intro</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:950;90:467;1:317">
            <p className="leading-[1.2]">01</p>
          </div>
        </div>
      </a>
      <a className="relative shrink-0" data-name="Link" href="#about" data-node-id="I1:950;90:480">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:950;90:480;1:316">
            <p className="leading-[1.2]">About</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:950;90:480;1:317">
            <p className="leading-[1.2]">02</p>
          </div>
        </div>
      </a>
      <a className="relative shrink-0" data-name="Link" href="#work" data-node-id="I1:950;90:481">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:950;90:481;1:316">
            <p className="leading-[1.2]">Work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:950;90:481;1:317">
            <p className="leading-[1.2]">03</p>
          </div>
        </div>
      </a>
      <a className="relative shrink-0" data-name="Link" href="#contact" data-node-id="I1:950;90:482">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:950;90:482;1:316">
            <p className="leading-[1.2]">Contact</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:950;90:482;1:317">
            <p className="leading-[1.2]">04</p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentsTablet() {
  return (
    <div className="content-stretch flex flex-col items-start py-[14px] relative shrink-0 w-full" data-name="Contents" data-node-id="I1:950;1:256">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <LabelsTablet />
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Content" data-node-id="I1:950;1:250">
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
    <nav aria-label="Main navigation" className="bg-white fixed left-0 right-0 top-0 z-[9999]" data-name="Navigation" data-node-id="1:950">
      <div className="content-stretch flex items-start relative size-full">
        <ContentTablet />
      </div>
    </nav>
  );
}

function ContentTablet1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="111:447">
      <div className="col-1 h-[76px] relative row-1 shrink-0 w-[285px]" data-name="Vector" data-node-id="110:568">
        <img alt="MKD 01" className="absolute block inset-0" width={285} height={76} src="/assets/67c90faea42777a9cb8a3ce721f9edca1e8004f5.svg" />
      </div>
    </div>
  );
}

function HeroTablet() {
  return (
    <div className="bg-[#faf9f6] h-[540px] relative shrink-0 w-full" data-name="Hero" data-node-id="1:639">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-end p-[32px] relative size-full">
          <ContentTablet1 />
        </div>
      </div>
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function ContentTablet2() {
  return (
    <div className="[word-break:break-word] font-['Rethink_Sans:Medium',sans-serif] font-medium gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 text-black w-full" data-name="Content" data-node-id="1:642">
      <div className="col-[1/span_3] flex flex-col justify-center justify-self-start relative row-1 self-start shrink-0 text-[45px] tracking-[-0.45px] w-[256px]" data-node-id="1:643">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">01</span>
          <span className="leading-[1.1]">{`  Intro`}</span>
        </h2>
      </div>
      <div className="col-[4/span_5] flex flex-col justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[26px] tracking-[-0.52px]" data-node-id="5:159">
        <p className="leading-[1.2]">I’m a UI designer who enjoys creating elegant, user-focused interfaces that feel both purposeful and refined.</p>
      </div>
    </div>
  );
}

function IntroSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Intro Section" id="intro" tabIndex={-1} data-appear="0" data-node-id="1:641">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet2 />
        </div>
      </div>
    </section>
  );
}

function Frame280Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-node-id="100:573">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="100:564">
        <h3 className="block leading-[1.2]">How I can help</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full" data-node-id="100:559">
        <p className="leading-[1.2]">I design thoughtful, scalable interfaces that support both user needs and business goals. From shaping visual identity and component systems to refining complex user journeys, I help teams turn ideas into polished digital products across web and mobile.</p>
      </div>
    </div>
  );
}

function Frame279Tablet() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[32px] items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-node-id="100:554">
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="70:785">
        <p className="leading-[1.2] mb-0">I’m Mark, a UI designer from Hungary with 5 years of experience designing and building digital interfaces. I’ve mainly worked on custom ecommerce websites and membership-based platforms, and I also design a wide range of other interfaces with a focus on clarity, usability, and visual consistency.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">With a background in frontend development, I understand how design translates into code, which helps me collaborate effectively with developers and create production-ready UI systems.</p>
      </div>
      <Frame280Tablet />
    </div>
  );
}

function ContentTablet3() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="70:761">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="70:762">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">02</span>
          <span className="leading-[1.1]">{`  About`}</span>
        </h2>
      </div>
      <Frame279Tablet />
    </div>
  );
}

function AboutSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="About Section" id="about" tabIndex={-1} data-node-id="70:760">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet3 />
        </div>
      </div>
    </section>
  );
}

function ContentTablet4() {
  return (
    <div className="[word-break:break-word] font-['Rethink_Sans:Medium',sans-serif] font-medium gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="70:792">
      <div className="col-[1/span_4] flex flex-col justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="70:793">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">03</span>
          <span className="leading-[1.1]">{`  Work`}</span>
        </h2>
      </div>
      <div className="col-[5/span_4] flex flex-col justify-center justify-self-stretch relative row-1 self-stretch shrink-0 text-[#575757] text-[16px]" data-node-id="70:794">
        <p className="leading-[1.2]">A selection of projects showcasing my approach to UI design, problem-solving, and creating clear, consistent digital experiences</p>
      </div>
    </div>
  );
}

function TagTablet() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:872">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:873">
        <p className="leading-[1.2]">ecommerce</p>
      </div>
    </li>
  );
}

function TagTablet1() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:874">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:875">
        <p className="leading-[1.2]">ui design</p>
      </div>
    </li>
  );
}

function TagTablet2() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:876">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:877">
        <p className="leading-[1.2]">shopify</p>
      </div>
    </li>
  );
}

function TagTablet3() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:878">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:879">
        <p className="leading-[1.2]">website design</p>
      </div>
    </li>
  );
}

function ListTablet() {
  return (
    <ul className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="List" data-node-id="70:871">
      <TagTablet />
      <TagTablet1 />
      <TagTablet2 />
      <TagTablet3 />
    </ul>
  );
}

function DescriptionTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Description" data-node-id="70:868">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[26px] text-black tracking-[-0.52px] w-full" data-node-id="70:869">
        <p className="leading-[1.2]">Ormonde Jayne</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="70:870">
        <p className="leading-[1.2]">A full ecommerce website redesign for Ormonde Jayne, a London-based niche perfume house, focused on modernising the UI, improving usability, and strengthening conversion through clearer storytelling and premium design.</p>
      </div>
      <ListTablet />
    </div>
  );
}

function ActionsTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-name="Actions" data-node-id="111:500">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/ormondejayne" target="_self" data-name="Link" data-node-id="70:880">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I70:880;1:316">
            <p className="leading-[1.2]">View work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I70:880;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.ormondejayne.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="111:489">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I111:489;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I111:489;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function Frame276Tablet() {
  return (
    <div className="col-[5/span_4] justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="70:867">
      <div className="content-stretch flex flex-col gap-[24px] items-start pt-[8px] relative size-full">
        <DescriptionTablet />
        <ActionsTablet />
      </div>
    </div>
  );
}

function Image1Tablet() {
  return (
    <div className="aspect-[467/295.36260986328125] pointer-events-none relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-full" data-name="Image 1" data-node-id="70:833">
      <div className="absolute inset-0 overflow-hidden rounded-tl-[2px] rounded-tr-[2px]">
        <img alt="Ormonde Jayne Figma Mockup" className="absolute h-[153.94%] left-0 max-w-none top-[-3.51%] w-full" src={imgImage1} loading="lazy" decoding="async" />
      </div>
      <div aria-hidden className="absolute border border-[#2d2d2d33] border-solid inset-[-1px] rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_2px_25px_0px_#10101033]" />
    </div>
  );
}

function Frame277Tablet() {
  return (
    <a className="aspect-[352/214.15081787109375] col-[1/span_4] cursor-pointer justify-self-stretch relative row-1 shrink-0" href="/ormondejayne" target="_self" aria-label="View the Ormonde Jayne case study" data-node-id="91:1075">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame277} loading="lazy" decoding="async" />
        <div className="absolute bg-[#0000001a] inset-0" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[24px] px-[24px] relative size-full">
          <Image1Tablet />
        </div>
      </div>
    </a>
  );
}

function ContentTablet5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] pt-[64px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="70:815">
      <Frame276Tablet />
      <Frame277Tablet />
    </div>
  );
}

function Image1Tablet1() {
  return (
    <div className="aspect-[467/295.36260986328125] pointer-events-none relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-full" data-name="Image 1" data-node-id="92:1589">
      <div className="absolute inset-0 overflow-hidden rounded-tl-[2px] rounded-tr-[2px]">
        <img alt="BMW Figma Mockup" className="absolute h-[193.2%] left-0 max-w-none top-[0.01%] w-full" src={imgImage2} loading="lazy" decoding="async" />
      </div>
      <div aria-hidden className="absolute border border-[#2d2d2d33] border-solid inset-[-1px] rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_2px_25px_0px_#10101033]" />
    </div>
  );
}

function Frame278Tablet() {
  return (
    <a className="aspect-[467/286.8846435546875] col-[1/span_4] cursor-pointer justify-self-stretch relative row-1 shrink-0" href="/bmwexcellenceclub" target="_self" aria-label="View the BMW Excellence Club case study" data-node-id="92:1588">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame278} loading="lazy" decoding="async" />
        <div className="absolute bg-[#0000001a] inset-0" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[24px] px-[24px] relative size-full">
          <Image1Tablet1 />
        </div>
      </div>
    </a>
  );
}

function TagTablet4() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:922">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:923">
        <p className="leading-[1.2]">premium lifestyle</p>
      </div>
    </li>
  );
}

function TagTablet5() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:924">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:925">
        <p className="leading-[1.2]">UI/UX design</p>
      </div>
    </li>
  );
}

function TagTablet6() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:926">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:927">
        <p className="leading-[1.2]">custom platform</p>
      </div>
    </li>
  );
}

function TagTablet7() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:928">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:929">
        <p className="leading-[1.2]">enterprise</p>
      </div>
    </li>
  );
}

function ListTablet1() {
  return (
    <ul className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="List" data-node-id="70:921">
      <TagTablet4 />
      <TagTablet5 />
      <TagTablet6 />
      <TagTablet7 />
    </ul>
  );
}

function DescriptionTablet1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Description" data-node-id="70:918">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[26px] text-black tracking-[-0.52px] w-full" data-node-id="70:919">
        <p className="leading-[1.2]">BMW Excellence Club</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="70:920">
        <p className="leading-[1.2]">UX/UI design for BMW Excellence Club, an invite-only lifestyle platform for premium BMW owners, focused on clarity, usability, and absolute consistency with BMW’s global design system.</p>
      </div>
      <ListTablet1 />
    </div>
  );
}

function ActionsTablet1() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-name="Actions" data-node-id="111:518">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/bmwexcellenceclub" target="_self" data-name="Link" data-node-id="70:930">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I70:930;1:316">
            <p className="leading-[1.2]">View work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I70:930;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bmwexcellenceclub.co.za" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="111:507">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I111:507;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I111:507;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function Frame276Tablet1() {
  return (
    <div className="col-[5/span_4] justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="70:917">
      <div className="content-stretch flex flex-col gap-[24px] items-start pt-[8px] relative size-full">
        <DescriptionTablet1 />
        <ActionsTablet1 />
      </div>
    </div>
  );
}

function ContentTablet6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] pt-[64px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="70:915">
      <Frame278Tablet />
      <Frame276Tablet1 />
    </div>
  );
}

function Image1Tablet2() {
  return (
    <div className="aspect-[467/295.36260986328125] pointer-events-none relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-full" data-name="Image 1" data-node-id="2027:656">
      <div className="absolute inset-0 overflow-hidden rounded-tl-[2px] rounded-tr-[2px]">
        <img alt="Bramley Figma Mockup" className="absolute h-[267.61%] left-0 max-w-none top-0 w-full" src={imgImage3} loading="lazy" decoding="async" />
      </div>
      <div aria-hidden className="absolute border border-[#2d2d2d33] border-solid inset-[-1px] rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_2px_25px_0px_#10101033]" />
    </div>
  );
}

function Frame278Tablet1() {
  return (
    <a className="aspect-[467/286.8846435546875] col-[1/span_4] cursor-pointer justify-self-stretch relative row-1 shrink-0" href="/bramley" target="_self" aria-label="View the Bramley case study" data-node-id="2027:655">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame279} loading="lazy" decoding="async" />
        <div className="absolute bg-[#0000001a] inset-0" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[24px] px-[24px] relative size-full">
          <Image1Tablet2 />
        </div>
      </div>
    </a>
  );
}

function TagTablet8() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:826">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:827">
        <p className="leading-[1.2]">website design</p>
      </div>
    </li>
  );
}

function TagTablet9() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:830">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:831">
        <p className="leading-[1.2]">ecommerce</p>
      </div>
    </li>
  );
}

function TagTablet10() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:664">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:665">
        <p className="leading-[1.2]">UI/UX design</p>
      </div>
    </li>
  );
}

function TagTablet11() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:828">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:829">
        <p className="leading-[1.2]">shopify</p>
      </div>
    </li>
  );
}

function TagTablet12() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:1436">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:1437">
        <p className="leading-[1.2]">subscriptions</p>
      </div>
    </li>
  );
}

function TagTablet13() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:1447">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:1448">
        <p className="leading-[1.2]">b2b</p>
      </div>
    </li>
  );
}

function ListTablet2() {
  return (
    <ul className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="List" data-node-id="2027:661">
      <TagTablet8 />
      <TagTablet9 />
      <TagTablet10 />
      <TagTablet11 />
      <TagTablet12 />
      <TagTablet13 />
    </ul>
  );
}

function DescriptionTablet2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Description" data-node-id="2027:658">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[26px] text-black tracking-[-0.52px] w-full" data-node-id="2027:659">
        <p className="leading-[1.2]">Bramley</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="2027:660">
        <p className="leading-[1.2]">{`UX/UI design for Bramley, a UK skincare brand, covering a Shopify store redesign, a subscription flow and a separate wholesale site, built around the brand's own illustrations.`}</p>
      </div>
      <ListTablet2 />
    </div>
  );
}

function ActionsTablet2() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-name="Actions" data-node-id="2027:670">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/bramley" target="_self" data-name="Link" data-node-id="2027:671">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2027:671;1:316">
            <p className="leading-[1.2]">View work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2027:671;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bramleyproducts.co.uk/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="2027:672">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I2027:672;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2027:672;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function Frame276Tablet2() {
  return (
    <div className="col-[5/span_4] justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="2027:657">
      <div className="content-stretch flex flex-col gap-[24px] items-start pt-[8px] relative size-full">
        <DescriptionTablet2 />
        <ActionsTablet2 />
      </div>
    </div>
  );
}

function ContentTablet7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] pt-[64px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2027:654">
      <Frame278Tablet1 />
      <Frame276Tablet2 />
    </div>
  );
}

function WorkSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Work Section" id="work" tabIndex={-1} data-node-id="70:791">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet4 />
          <ContentTablet5 />
          <ContentTablet6 />
          <ContentTablet7 />
        </div>
      </div>
    </section>
  );
}

function RiLinkedinBoxFillTablet1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="70:1224">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="ri:linkedin-box-fill">
          <path d="M15.28 15.2825H13.0592V11.8017C13.0592 10.9717 13.0425 9.90333 11.9008 9.90333C10.7433 9.90333 10.5667 10.8067 10.5667 11.7408V15.2825H8.345V8.125H10.4783V9.1H10.5075C10.8058 8.53833 11.5308 7.94417 12.6142 7.94417C14.8642 7.94417 15.2808 9.42583 15.2808 11.3542L15.28 15.2825ZM5.83667 7.14583C5.66713 7.14605 5.49922 7.11281 5.34255 7.04801C5.18589 6.9832 5.04356 6.88812 4.92371 6.7682C4.80387 6.64828 4.70888 6.50588 4.64418 6.34918C4.57947 6.19247 4.54634 6.02454 4.54667 5.855C4.54683 5.59986 4.62265 5.3505 4.76453 5.13846C4.90642 4.92641 5.108 4.76119 5.34377 4.66371C5.57955 4.56623 5.83895 4.54085 6.08915 4.59078C6.33935 4.64072 6.56913 4.76373 6.74942 4.94426C6.92972 5.12478 7.05243 5.35472 7.10204 5.60498C7.15166 5.85525 7.12594 6.11461 7.02815 6.35026C6.93036 6.58592 6.76489 6.78728 6.55266 6.92889C6.34043 7.0705 6.09097 7.146 5.83583 7.14583M6.94917 15.2825H4.7225V8.125H6.95L6.94917 15.2825ZM16.3917 2.5H3.60833C2.995 2.5 2.5 2.98333 2.5 3.58083V16.4192C2.5 17.0167 2.995 17.5 3.60667 17.5H16.3892C17 17.5 17.5 17.0167 17.5 16.4192V3.58083C17.5 2.98417 17 2.5 16.3883 2.5H16.3917Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame16Tablet() {
  return (
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-node-id="70:1223">
      <RiLinkedinBoxFillTablet1 />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="70:1226">
        <p className="leading-[1.2] text-[13px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineTablet1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="70:1228">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="mdi:email-arrow-right-outline">
          <path d="M10.8333 15.8333C10.8333 15.55 10.8667 15.275 10.9083 15H3.33333V6.66667L10 10.8333L16.6667 6.66667V10.9083C17.2667 11.0083 17.825 11.2167 18.3333 11.5083V5C18.3333 4.08333 17.5833 3.33333 16.6667 3.33333H3.33333C2.41667 3.33333 1.66667 4.08333 1.66667 5V15C1.66667 15.9167 2.41667 16.6667 3.33333 16.6667H10.9083C10.8667 16.3917 10.8333 16.1167 10.8333 15.8333ZM16.6667 5L10 9.16667L3.33333 5H16.6667ZM16.6667 18.3333V16.6667H13.3333V15H16.6667V13.3333L19.1667 15.8333L16.6667 18.3333Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame17Tablet() {
  return (
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-node-id="70:1227">
      <MdiEmailArrowRightOutlineTablet1 />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.26px] whitespace-nowrap" data-node-id="70:1230">
        <p className="leading-[1.2] text-[13px]">Email</p>
      </div>
    </a>
  );
}

function Frame18Tablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-node-id="70:1222">
      <Frame16Tablet />
      <Frame17Tablet />
    </div>
  );
}

function ContactTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Contact" data-node-id="70:1220">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.26px] whitespace-nowrap" data-node-id="70:1221">
        <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid leading-[1.2] text-[13px] underline" href="https://drive.google.com/file/d/1gxKf3G2r5M1Ht1gj73WjIMpVmp8fsC3L/view?usp=sharing" target="_blank" rel="noopener noreferrer">
          Download my CV
        <span className="sr-only"> (opens in new tab)</span></a>
      </div>
      <Frame18Tablet />
    </div>
  );
}

function ContentTablet9() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[32px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Content" data-node-id="70:1218">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[16px] w-full whitespace-pre-wrap" data-node-id="70:1219">
        <p className="leading-[1.2] mb-0">I’m currently open to new UI design opportunities and excited to take on new challenges.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">If you think my experience could be a good fit for your team, don’t hesitate to contact me via email or message me on LinkedIn.</p>
      </div>
      <ContactTablet />
    </div>
  );
}

function ContentTablet8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="70:1170">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[45px] text-black tracking-[-0.45px]" data-node-id="70:1171">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">04</span>
          <span className="leading-[1.1]">{`  Contact`}</span>
        </h2>
      </div>
      <ContentTablet9 />
    </div>
  );
}

function ContactSectionTablet() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Contact Section" id="contact" tabIndex={-1} data-node-id="70:1169">
      <div aria-hidden className="absolute border-[#0000001a] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentTablet8 />
        </div>
      </div>
    </section>
  );
}

function LegalTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center min-w-px relative" data-name="Legal" data-node-id="I1:949;35:2054">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I1:949;35:2056">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:949;35:2056;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:949;35:2056;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I1:949;35:2058">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:949;35:2058;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:949;35:2058;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="I1:949;35:2053">
      <LegalTablet />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I1:949;35:2060">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[13px] text-black tracking-[-0.26px]" data-node-id="I1:949;35:2060;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:949;35:2060;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentTablet10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I1:949;1:204">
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
    <main className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" tabIndex={-1} data-name="Main" id="top" data-node-id="1:640">
      <h1 className="sr-only">Mark Kovacs Design</h1>
      <HeroTablet />
      <IntroSectionTablet />
      <AboutSectionTablet />
      <WorkSectionTablet />
      <ContactSectionTablet />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="1:949">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentTablet10 />
        </div>
      </footer>
    </main>
  );
}

function TabletTablet() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-1_637" data-height="3002.15087890625" data-name="Tablet" data-node-id="1:637" data-width="800">
      <NavigationTablet />
      <MainTablet />
    </div>
  );
}

function LogoDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Logo" data-node-id="I1:324;1:236">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[32px] pr-[20px] py-[30px] relative size-full">
          <a className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black whitespace-nowrap" href="/" target="_self" data-node-id="I1:324;30:1772">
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
    <div className="relative shrink-0 w-full" data-name="List" data-node-id="I1:324;1:238">
      <div aria-hidden className="absolute border-[#0000001a] border-b border-solid inset-0 pointer-events-none" />
      <ol className="content-stretch flex flex-col gap-[12px] items-start pb-[30px] pl-[32px] pr-[20px] relative size-full">
        <li className="relative shrink-0">
          <a className="block cursor-pointer size-full" data-name="Link" href="#intro" data-node-id="I1:324;1:239">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I1:324;1:239;1:316">
                <p className="leading-[1.2]">Intro</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:324;1:239;1:317">
                <p className="leading-[1.2]">01</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="block cursor-pointer size-full" data-name="Link" href="#about" data-node-id="I1:324;1:240">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I1:324;1:240;1:316">
                <p className="leading-[1.2]">About</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:324;1:240;1:317">
                <p className="leading-[1.2]">02</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="block cursor-pointer size-full" data-name="Link" href="#work" data-node-id="I1:324;1:241">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I1:324;1:241;1:316">
                <p className="leading-[1.2]">Work</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:324;1:241;1:317">
                <p className="leading-[1.2]">03</p>
              </div>
            </div>
          </a>
        </li>
        <li className="relative shrink-0">
          <a className="block cursor-pointer size-full" data-name="Link" href="#contact" data-node-id="I1:324;1:242">
            <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I1:324;1:242;1:316">
                <p className="leading-[1.2]">Contact</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:324;1:242;1:317">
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
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="I1:324;32:1858">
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
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Go to LinkedIn" data-node-id="I1:324;32:1857">
      <RiLinkedinBoxFillDesktop />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="I1:324;32:1860">
        <p className="leading-[1.2] text-[15px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineDesktop() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="I1:324;32:1862">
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
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Send Email" data-node-id="I1:324;32:1861">
      <MdiEmailArrowRightOutlineDesktop />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="I1:324;32:1864">
        <p className="leading-[1.2] text-[15px]">Email</p>
      </div>
    </a>
  );
}

function Frame18Desktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-node-id="I1:324;32:1856">
      <GoToLinkedInDesktop />
      <SendEmailDesktop />
    </div>
  );
}

function ContactDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Contact" data-node-id="I1:324;1:245">
      <div className="content-stretch flex flex-col gap-[24px] items-start pl-[32px] pr-[20px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I1:324;32:1897">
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
    <nav aria-label="Main navigation" className="bg-white shrink-0 sticky top-0 w-[250px]" data-name="Navigation" data-node-id="1:324">
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-[30px] relative size-full">
        <LogoDesktop />
        <ListDesktop />
        <ContactDesktop />
      </div>
    </nav>
  );
}

function ContentDesktop() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="111:444">
      <div className="col-1 h-[76px] relative row-1 shrink-0 w-[285px]" data-name="Vector" data-node-id="110:567">
        <img alt="MKD 01" className="absolute block inset-0" width={285} height={76} src="/assets/67c90faea42777a9cb8a3ce721f9edca1e8004f5.svg" />
      </div>
    </div>
  );
}

function HeroDesktop() {
  return (
    <div className="bg-[#faf9f6] h-[540px] relative shrink-0 w-full" data-name="Hero" data-node-id="1:326">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-end p-[32px] relative size-full">
          <ContentDesktop />
        </div>
      </div>
      <div aria-hidden className="absolute border-[#0000001a] border-b border-l border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function ContentDesktop1() {
  return (
    <div className="[word-break:break-word] font-['Rethink_Sans:Medium',sans-serif] font-medium gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 text-black tracking-[-0.6px] w-full" data-name="Content" data-node-id="1:329">
      <div className="col-[1/span_3] flex flex-col justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[60px]" data-node-id="1:330">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">01</span>
          <span className="leading-[1.1]">{`  Intro`}</span>
        </h2>
      </div>
      <div className="col-[4/span_5] flex flex-col justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[30px]" data-node-id="1:331">
        <p className="leading-[1.2]">I’m a UI designer who enjoys creating elegant, user-focused interfaces that feel both purposeful and refined.</p>
      </div>
    </div>
  );
}

function IntroSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Intro Section" id="intro" tabIndex={-1} data-appear="0" data-node-id="1:328">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop1 />
        </div>
      </div>
    </section>
  );
}

function Frame280Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="100:571">
      <div className="flex flex-col font-['Rethink_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[15px] text-black tracking-[-0.15px] w-full" data-node-id="100:563">
        <h3 className="block leading-[1.2]">How I can help</h3>
      </div>
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full" data-node-id="100:558">
        <p className="leading-[1.2]">I design thoughtful, scalable interfaces that support both user needs and business goals. From shaping visual identity and component systems to refining complex user journeys, I help teams turn ideas into polished digital products across web and mobile.</p>
      </div>
    </div>
  );
}

function Frame279Desktop() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[32px] items-center justify-center justify-self-stretch relative row-1 self-start shrink-0" data-node-id="100:556">
      <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full whitespace-pre-wrap" data-node-id="70:781">
        <p className="leading-[1.2] mb-0">I’m Mark, a UI designer from Hungary with 5 years of experience designing and building digital interfaces. I’ve mainly worked on custom ecommerce websites and membership-based platforms, and I also design a wide range of other interfaces with a focus on clarity, usability, and visual consistency.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">With a background in frontend development, I understand how design translates into code, which helps me collaborate effectively with developers and create production-ready UI systems.</p>
      </div>
      <Frame280Desktop />
    </div>
  );
}

function ContentDesktop2() {
  return (
    <div className="[word-break:break-word] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="70:757">
      <div className="col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="70:758">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">02</span>
          <span className="leading-[1.1]">{`  About`}</span>
        </h2>
      </div>
      <Frame279Desktop />
    </div>
  );
}

function AboutSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="About Section" id="about" tabIndex={-1} data-node-id="70:756">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop2 />
        </div>
      </div>
    </section>
  );
}

function ContentDesktop3() {
  return (
    <div className="[word-break:break-word] font-['Rethink_Sans:Medium',sans-serif] font-medium gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] leading-[0] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="70:788">
      <div className="col-[1/span_4] flex flex-col justify-center justify-self-stretch relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="70:789">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">03</span>
          <span className="leading-[1.1]">{`  Work`}</span>
        </h2>
      </div>
      <div className="col-[5/span_4] flex flex-col justify-center justify-self-stretch relative row-1 self-stretch shrink-0 text-[#575757] text-[18px] tracking-[-0.18px]" data-node-id="70:790">
        <p className="leading-[1.2]">A selection of projects showcasing my approach to UI design, problem-solving, and creating clear, consistent digital experiences</p>
      </div>
    </div>
  );
}

function Image1Desktop() {
  return (
    <div className="aspect-[467/295.36260986328125] pointer-events-none relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-full" data-name="Image 1" data-node-id="70:829">
      <div className="absolute inset-0 overflow-hidden rounded-tl-[2px] rounded-tr-[2px]">
        <img alt="Ormonde Jayne Figma Mockup" className="absolute h-[153.94%] left-0 max-w-none top-[-3.51%] w-full" src={imgImage1} loading="lazy" decoding="async" />
      </div>
      <div aria-hidden className="absolute border border-[#2d2d2d33] border-solid inset-[-1px] rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_2px_25px_0px_#10101033]" />
    </div>
  );
}

function Frame277Desktop() {
  return (
    <a className="aspect-[467/286.8846435546875] col-[1/span_4] cursor-pointer justify-self-stretch relative row-1 shrink-0" href="/ormondejayne" target="_self" aria-label="View the Ormonde Jayne case study" data-node-id="91:1076">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame277} loading="lazy" decoding="async" />
        <div className="absolute bg-[#0000001a] inset-0" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[32px] px-[32px] relative size-full">
          <Image1Desktop />
        </div>
      </div>
    </a>
  );
}

function TagDesktop() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:840">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:841">
        <p className="leading-[1.2]">ecommerce</p>
      </div>
    </li>
  );
}

function TagDesktop1() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:842">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:843">
        <p className="leading-[1.2]">ui design</p>
      </div>
    </li>
  );
}

function TagDesktop2() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:844">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:845">
        <p className="leading-[1.2]">shopify</p>
      </div>
    </li>
  );
}

function TagDesktop3() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:846">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:847">
        <p className="leading-[1.2]">website design</p>
      </div>
    </li>
  );
}

function ListDesktop1() {
  return (
    <ul className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="List" data-node-id="70:839">
      <TagDesktop />
      <TagDesktop1 />
      <TagDesktop2 />
      <TagDesktop3 />
    </ul>
  );
}

function DescriptionDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Description" data-node-id="70:836">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[30px] text-black tracking-[-0.6px] w-full" data-node-id="70:837">
        <p className="leading-[1.2]">Ormonde Jayne</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="70:838">
        <p className="leading-[1.2]">A full ecommerce website redesign for Ormonde Jayne, a London-based niche perfume house, focused on modernising the UI, improving usability, and strengthening conversion through clearer storytelling and premium design.</p>
      </div>
      <ListDesktop1 />
    </div>
  );
}

function ActionsDesktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-name="Actions" data-node-id="111:501">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/ormondejayne" target="_self" data-name="Link" data-node-id="70:848">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I70:848;1:316">
            <p className="leading-[1.2]">View work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I70:848;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.ormondejayne.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="111:488">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I111:488;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I111:488;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function Frame276Desktop() {
  return (
    <div className="col-[5/span_4] justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="70:835">
      <div className="content-stretch flex flex-col gap-[32px] items-start pt-[16px] relative size-full">
        <DescriptionDesktop />
        <ActionsDesktop />
      </div>
    </div>
  );
}

function ContentDesktop4() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] pt-[64px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="70:812">
      <Frame277Desktop />
      <Frame276Desktop />
    </div>
  );
}

function Image1Desktop1() {
  return (
    <div className="aspect-[467/295.36260986328125] pointer-events-none relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-full" data-name="Image 1" data-node-id="92:1584">
      <div className="absolute inset-0 overflow-hidden rounded-tl-[2px] rounded-tr-[2px]">
        <img alt="BMW Figma Mockup" className="absolute h-[193.2%] left-0 max-w-none top-[0.01%] w-full" src={imgImage2} loading="lazy" decoding="async" />
      </div>
      <div aria-hidden className="absolute border border-[#2d2d2d33] border-solid inset-[-1px] rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_2px_25px_0px_#10101033]" />
    </div>
  );
}

function Frame278Desktop() {
  return (
    <a className="aspect-[467/286.8846435546875] col-[1/span_4] cursor-pointer justify-self-stretch relative row-1 shrink-0" href="/bmwexcellenceclub" target="_self" aria-label="View the BMW Excellence Club case study" data-node-id="92:1583">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame278} loading="lazy" decoding="async" />
        <div className="absolute bg-[#0000001a] inset-0" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[32px] px-[32px] relative size-full">
          <Image1Desktop1 />
        </div>
      </div>
    </a>
  );
}

function TagDesktop4() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:906">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:907">
        <p className="leading-[1.2]">premium lifestyle</p>
      </div>
    </li>
  );
}

function TagDesktop5() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:908">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:909">
        <p className="leading-[1.2]">UI/UX design</p>
      </div>
    </li>
  );
}

function TagDesktop6() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:910">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:911">
        <p className="leading-[1.2]">custom platform</p>
      </div>
    </li>
  );
}

function TagDesktop7() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="70:912">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="70:913">
        <p className="leading-[1.2]">enterprise</p>
      </div>
    </li>
  );
}

function ListDesktop2() {
  return (
    <ul className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="List" data-node-id="70:905">
      <TagDesktop4 />
      <TagDesktop5 />
      <TagDesktop6 />
      <TagDesktop7 />
    </ul>
  );
}

function DescriptionDesktop1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Description" data-node-id="70:902">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[30px] text-black tracking-[-0.6px] w-full" data-node-id="70:903">
        <p className="leading-[1.2]">BMW Excellence Club</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="70:904">
        <p className="leading-[1.2]">UX/UI design for BMW Excellence Club, an invite-only lifestyle platform for premium BMW owners, focused on clarity, usability, and absolute consistency with BMW’s global design system.</p>
      </div>
      <ListDesktop2 />
    </div>
  );
}

function ActionsDesktop1() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-name="Actions" data-node-id="111:519">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/bmwexcellenceclub" target="_self" data-name="Link" data-node-id="70:914">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I70:914;1:316">
            <p className="leading-[1.2]">View work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I70:914;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bmwexcellenceclub.co.za" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="111:506">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I111:506;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I111:506;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function Frame276Desktop1() {
  return (
    <div className="col-[5/span_4] justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="70:901">
      <div className="content-stretch flex flex-col gap-[32px] items-start pt-[16px] relative size-full">
        <DescriptionDesktop1 />
        <ActionsDesktop1 />
      </div>
    </div>
  );
}

function ContentDesktop5() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] pt-[64px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="70:899">
      <Frame278Desktop />
      <Frame276Desktop1 />
    </div>
  );
}

function Image1Desktop2() {
  return (
    <div className="aspect-[467/295.36260986328125] pointer-events-none relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-full" data-name="Image 1" data-node-id="2027:637">
      <div className="absolute inset-0 overflow-hidden rounded-tl-[2px] rounded-tr-[2px]">
        <img alt="Bramley Figma Mockup" className="absolute h-[267.61%] left-0 max-w-none top-0 w-full" src={imgImage3} loading="lazy" decoding="async" />
      </div>
      <div aria-hidden className="absolute border border-[#2d2d2d33] border-solid inset-[-1px] rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_2px_25px_0px_#10101033]" />
    </div>
  );
}

function Frame278Desktop1() {
  return (
    <a className="aspect-[467/286.8846435546875] col-[1/span_4] cursor-pointer justify-self-stretch relative row-1 shrink-0" href="/bramley" target="_self" aria-label="View the Bramley case study" data-node-id="2027:636">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame279} loading="lazy" decoding="async" />
        <div className="absolute bg-[#0000001a] inset-0" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[32px] px-[32px] relative size-full">
          <Image1Desktop2 />
        </div>
      </div>
    </a>
  );
}

function TagDesktop8() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:814">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:815">
        <p className="leading-[1.2]">website design</p>
      </div>
    </li>
  );
}

function TagDesktop9() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:810">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:811">
        <p className="leading-[1.2]">ecommerce</p>
      </div>
    </li>
  );
}

function TagDesktop10() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:645">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:646">
        <p className="leading-[1.2]">UI/UX design</p>
      </div>
    </li>
  );
}

function TagDesktop11() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:812">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:813">
        <p className="leading-[1.2]">shopify</p>
      </div>
    </li>
  );
}

function TagDesktop12() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:1434">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:1435">
        <p className="leading-[1.2]">subscriptions</p>
      </div>
    </li>
  );
}

function TagDesktop13() {
  return (
    <li className="bg-[#f4f4f4] content-stretch flex items-center justify-center px-[6px] py-[4px] relative shrink-0" data-name="Tag" data-node-id="2027:1445">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[-0.14px] whitespace-nowrap" data-node-id="2027:1446">
        <p className="leading-[1.2]">b2b</p>
      </div>
    </li>
  );
}

function ListDesktop3() {
  return (
    <ul className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="List" data-node-id="2027:642">
      <TagDesktop8 />
      <TagDesktop9 />
      <TagDesktop10 />
      <TagDesktop11 />
      <TagDesktop12 />
      <TagDesktop13 />
    </ul>
  );
}

function DescriptionDesktop2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Description" data-node-id="2027:639">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[30px] text-black tracking-[-0.6px] w-full" data-node-id="2027:640">
        <p className="leading-[1.2]">Bramley</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[14px] tracking-[-0.14px] w-full" data-node-id="2027:641">
        <p className="leading-[1.2]">{`UX/UI design for Bramley, a UK skincare brand, covering a Shopify store redesign, a subscription flow and a separate wholesale site, built around the brand's own illustrations.`}</p>
      </div>
      <ListDesktop3 />
    </div>
  );
}

function ActionsDesktop2() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-name="Actions" data-node-id="2027:651">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="/bramley" target="_self" data-name="Link" data-node-id="2027:652">
        <div className="[word-break:break-word] content-stretch flex font-['Rethink_Sans:Medium',sans-serif] font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2027:652;1:316">
            <p className="leading-[1.2]">View work</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2027:652;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` +`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.bramleyproducts.co.uk/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="2027:653">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I2027:653;1:316">
            <p className="leading-[1.2]">Visit live</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I2027:653;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function Frame276Desktop2() {
  return (
    <div className="col-[5/span_4] justify-self-stretch relative row-1 self-stretch shrink-0" data-node-id="2027:638">
      <div className="content-stretch flex flex-col gap-[32px] items-start pt-[16px] relative size-full">
        <DescriptionDesktop2 />
        <ActionsDesktop2 />
      </div>
    </div>
  );
}

function ContentDesktop6() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] pt-[64px] relative shrink-0 w-full" data-name="Content" data-appear="160" data-node-id="2027:635">
      <Frame278Desktop1 />
      <Frame276Desktop2 />
    </div>
  );
}

function WorkSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Work Section" id="work" tabIndex={-1} data-node-id="70:787">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop3 />
          <ContentDesktop4 />
          <ContentDesktop5 />
          <ContentDesktop6 />
        </div>
      </div>
    </section>
  );
}

function RiLinkedinBoxFillDesktop1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ri:linkedin-box-fill" data-node-id="70:1196">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="ri:linkedin-box-fill">
          <path d="M15.28 15.2825H13.0592V11.8017C13.0592 10.9717 13.0425 9.90333 11.9008 9.90333C10.7433 9.90333 10.5667 10.8067 10.5667 11.7408V15.2825H8.345V8.125H10.4783V9.1H10.5075C10.8058 8.53833 11.5308 7.94417 12.6142 7.94417C14.8642 7.94417 15.2808 9.42583 15.2808 11.3542L15.28 15.2825ZM5.83667 7.14583C5.66713 7.14605 5.49922 7.11281 5.34255 7.04801C5.18589 6.9832 5.04356 6.88812 4.92371 6.7682C4.80387 6.64828 4.70888 6.50588 4.64418 6.34918C4.57947 6.19247 4.54634 6.02454 4.54667 5.855C4.54683 5.59986 4.62265 5.3505 4.76453 5.13846C4.90642 4.92641 5.108 4.76119 5.34377 4.66371C5.57955 4.56623 5.83895 4.54085 6.08915 4.59078C6.33935 4.64072 6.56913 4.76373 6.74942 4.94426C6.92972 5.12478 7.05243 5.35472 7.10204 5.60498C7.15166 5.85525 7.12594 6.11461 7.02815 6.35026C6.93036 6.58592 6.76489 6.78728 6.55266 6.92889C6.34043 7.0705 6.09097 7.146 5.83583 7.14583M6.94917 15.2825H4.7225V8.125H6.95L6.94917 15.2825ZM16.3917 2.5H3.60833C2.995 2.5 2.5 2.98333 2.5 3.58083V16.4192C2.5 17.0167 2.995 17.5 3.60667 17.5H16.3892C17 17.5 17.5 17.0167 17.5 16.4192V3.58083C17.5 2.98417 17 2.5 16.3883 2.5H16.3917Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame16Desktop() {
  return (
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-node-id="70:1195">
      <RiLinkedinBoxFillDesktop1 />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="70:1198">
        <p className="leading-[1.2] text-[15px]">LinkedIn</p>
      </div>
    <span className="sr-only"> (opens in new tab)</span></a>
  );
}

function MdiEmailArrowRightOutlineDesktop1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mdi:email-arrow-right-outline" data-node-id="70:1200">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="mdi:email-arrow-right-outline">
          <path d="M10.8333 15.8333C10.8333 15.55 10.8667 15.275 10.9083 15H3.33333V6.66667L10 10.8333L16.6667 6.66667V10.9083C17.2667 11.0083 17.825 11.2167 18.3333 11.5083V5C18.3333 4.08333 17.5833 3.33333 16.6667 3.33333H3.33333C2.41667 3.33333 1.66667 4.08333 1.66667 5V15C1.66667 15.9167 2.41667 16.6667 3.33333 16.6667H10.9083C10.8667 16.3917 10.8333 16.1167 10.8333 15.8333ZM16.6667 5L10 9.16667L3.33333 5H16.6667ZM16.6667 18.3333V16.6667H13.3333V15H16.6667V13.3333L19.1667 15.8333L16.6667 18.3333Z" fill="#575757" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame17Desktop() {
  return (
    <a className="content-stretch flex gap-[4px] items-center relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-node-id="70:1199">
      <MdiEmailArrowRightOutlineDesktop1 />
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[0px] text-black text-left tracking-[-0.3px] whitespace-nowrap" data-node-id="70:1202">
        <p className="leading-[1.2] text-[15px]">Email</p>
      </div>
    </a>
  );
}

function Frame18Desktop1() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-start relative shrink-0" data-node-id="70:1194">
      <Frame16Desktop />
      <Frame17Desktop />
    </div>
  );
}

function ContactDesktop1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Contact" data-node-id="70:1192">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[0px] tracking-[-0.3px] whitespace-nowrap" data-node-id="70:1193">
        <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid leading-[1.2] text-[15px] underline" href="https://drive.google.com/file/d/1gxKf3G2r5M1Ht1gj73WjIMpVmp8fsC3L/view?usp=sharing" target="_blank" rel="noopener noreferrer">
          Download my CV
        <span className="sr-only"> (opens in new tab)</span></a>
      </div>
      <Frame18Desktop1 />
    </div>
  );
}

function ContentDesktop8() {
  return (
    <div className="col-[5/span_4] content-stretch flex flex-col gap-[32px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Content" data-node-id="70:1190">
      <div className="[word-break:break-word] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#575757] text-[18px] tracking-[-0.18px] w-full whitespace-pre-wrap" data-node-id="70:1191">
        <p className="leading-[1.2] mb-0">I’m currently open to new UI design opportunities and excited to take on new challenges.</p>
        <p aria-hidden="true" className="leading-[1.2] mb-0">​</p>
        <p className="leading-[1.2]">If you think my experience could be a good fit for your team, don’t hesitate to contact me via email or message me on LinkedIn.</p>
      </div>
      <ContactDesktop1 />
    </div>
  );
}

function ContentDesktop7() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(8,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] max-w-[1280px] relative shrink-0 w-full" data-name="Content" data-node-id="70:1166">
      <div className="[word-break:break-word] col-[1/span_4] flex flex-col font-['Rethink_Sans:Medium',sans-serif] font-medium justify-center justify-self-stretch leading-[0] relative row-1 self-start shrink-0 text-[60px] text-black tracking-[-0.6px]" data-node-id="70:1167">
        <h2 className="whitespace-pre-wrap">
          <span className="leading-[1.1] text-[#f44e00]">04</span>
          <span className="leading-[1.1]">{`  Contact`}</span>
        </h2>
      </div>
      <ContentDesktop8 />
    </div>
  );
}

function ContactSectionDesktop() {
  return (
    <section className="scroll-mt-[48px] min-[800px]:scroll-mt-[92px] min-[1280px]:scroll-mt-0 relative shrink-0 w-full" data-name="Contact Section" id="contact" tabIndex={-1} data-node-id="70:1165">
      <div aria-hidden className="absolute border-[#0000001a] border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[120px] pt-[32px] px-[32px] relative size-full">
          <ContentDesktop7 />
        </div>
      </div>
    </section>
  );
}

function LegalDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center min-w-px relative" data-name="Legal" data-node-id="I1:636;1:183">
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="mailto:kovacs.mark.akos@gmail.com" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I1:636;35:1997">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I1:636;35:1997;1:316">
            <p className="leading-[1.2]">kovacs.mark.akos@gmail.com</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:636;35:1997;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      </a>
      <a className="hover:[&_[data-node-id$=':316']]:text-[#575757] hover:[&_[data-node-id$=':317']]:text-[#f44e00] focus-visible:[&_[data-node-id$=':316']]:text-[#575757] focus-visible:[&_[data-node-id$=':317']]:text-[#f44e00] relative shrink-0" href="https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/" target="_blank" rel="noopener noreferrer" data-name="Link" data-node-id="I1:636;35:2012">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I1:636;35:2012;1:316">
            <p className="leading-[1.2]">LinkedIn</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:636;35:2012;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇗`}</span></p>
          </div>
        </div>
      <span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="I1:636;1:182">
      <LegalDesktop />
      <a className="relative shrink-0" data-name="Link" href="#top" data-node-id="I1:636;110:541">
        <div className="[word-break:break-word] content-stretch flex font-medium items-start leading-[0] relative size-full text-left whitespace-nowrap">
          <div className="flex flex-col font-['Rethink_Sans:Medium',sans-serif] justify-center relative shrink-0 text-[15px] text-black tracking-[-0.3px]" data-node-id="I1:636;110:541;1:316">
            <p className="leading-[1.2]">Back to the top</p>
          </div>
          <div className="flex flex-col font-['Rethink_Sans:Medium','Noto_Sans_Math:Regular',sans-serif] justify-center relative shrink-0 text-[#575757] text-[10px] tracking-[-0.2px]" data-node-id="I1:636;110:541;1:317">
            <p className="leading-[1.2]"><span aria-hidden="true">{` ⇑`}</span></p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ContentDesktop9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="I1:636;1:181">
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
    <main className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative self-stretch" tabIndex={-1} data-name="Main" id="top" data-node-id="1:327">
      <h1 className="sr-only">Mark Kovacs Design</h1>
      <HeroDesktop />
      <IntroSectionDesktop />
      <AboutSectionDesktop />
      <WorkSectionDesktop />
      <ContactSectionDesktop />
      <footer className="relative shrink-0 w-full" data-name="Footer" data-node-id="1:636">
        <div className="content-stretch flex flex-col items-start pb-[32px] relative size-full">
          <ContentDesktop9 />
        </div>
      </footer>
    </main>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-white content-stretch flex items-start relative size-full" data-breakpoint="true" data-breakpoint-id="node-1_323" data-height="3228.65380859375" data-name="Desktop" data-node-id="1:323" data-width="1280">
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
