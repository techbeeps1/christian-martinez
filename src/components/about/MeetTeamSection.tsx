"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FiArrowRight } from "react-icons/fi";
import { IoLogoFacebook } from "react-icons/io";
import { FaSquareInstagram } from "react-icons/fa6";
import { AiFillTikTok } from "react-icons/ai";
import { CiUser } from "react-icons/ci";
import Link from "next/link";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  isAvatar: boolean;
  back:
    | {
        kind: "contact";
        specialties: string;
        credentials: string;
        email: string;
        office: string;
        phone: string;
        fax: string;
      }
    | {
        kind: "bio";
        paragraphs: string[];
        funFact: string;
      };
}

const teamMembers: TeamMember[] = [
  {
    id: "christian",
    name: "Christian Martinez Mairena",
    role: "Insurance Agent",
    image: "/christian-martinez.jpg",
    isAvatar: false,
    back: {
      kind: "contact",
      specialties: "Home, Auto, Life, and Business",
      credentials: "MBA | CA Producer Lic. #0H44542",
      email: "cmairena@farmersagent.com",
      office: "1302 Lincoln Ave Ste. 206, San Jose, CA 95125",
      phone: "650.298.8393",
      fax: "650.298.8698",
    },
  },
  {
    id: "sundus",
    name: "Sundus Khalid",
    role: "Team Member",
    image: "/sundus-khalid.jpg",
    isAvatar: false,
    back: {
      kind: "bio",
      paragraphs: [
        "Sun has been with the agency for three years, starting as a Customer Service Representative before moving into personal lines sales. Today, Sun manages the agency's leads and handles commercial servicing and outside and federal carrier policies, including the California FAIR Plan, California Earthquake Authority, flood, and Bamboo. Before joining the team, Sun worked in customer service, claims, and SEO, including as a CSR and trainer for Farmers agents across California.",
        "Sun holds a Bachelor's in Bioinformatics and is completing a Master's in Molecular Biology. Based in Istanbul, Türkiye, Sun enjoys reading, historic sites, museums, time by the sea, and long walks with good coffee and loud music.",
      ],
      funFact:
        '"I can turn almost anything into a research project, even choosing a restaurant!"',
    },
  },
  {
    id: "shalom",
    name: "Shalom Basharat",
    role: "Team Member",
    image: "/shalom-basharat.jpg",
    isAvatar: false,
    back: {
      kind: "bio",
      paragraphs: [
        "Before joining the agency, Shalom worked in sales and customer service across a wide range of industries, including mortgage lending, fleet technology, professional haircare, and online wine retail. Working with customers in such different fields gave Shalom a strong foundation in listening, explaining options clearly, and following through, which Shalom now brings to the agency's clients every day.",
        'Shalom holds an ACCA Diploma in Foundations in Accountancy and is based in Rawalpindi, Pakistan. Outside work, Shalom enjoys going to the gym (though "my belly still hasn\'t gotten the memo") and watching anime.',
      ],
      funFact:
        '"I recently passed my German A1 exam and I\'m now studying for A2!"',
    },
  },
  {
    id: "nahin",
    name: "Nahin Muhammad",
    role: "Team Member",
    image: "/nahinn-muhammad.jpg",
    isAvatar: false,
    back: {
      kind: "bio",
      paragraphs: [
        "Before joining the agency, Nahin spent three years at a customer support company serving the Papa John's pizza chain in the U.S., working up from CSR to supervisor. Nahin then joined EzyTeams, where Nahin first worked with Christian. That experience on both the front line and in leadership carries into the way Nahin supports the agency's clients today.",
        "Nahin holds a Bachelor's in Business and is based in Islamabad, Pakistan. Outside work, Nahin follows padel, football, cricket, F1, and chess, and enjoys watching documentaries (with a little doom scrolling on the side).",
      ],
      funFact:
        '"I genuinely believe I can talk my way out of almost anything."',
    },
  },
];

function TeamCard({ member }: { member: TeamMember }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="group relative [perspective:1200px] [-webkit-perspective:1200px] w-full h-[313px] sm:h-[420px] md:h-[452px] outline-none select-none cursor-pointer"
      onClick={() => setFlipped((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((prev) => !prev);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${member.name} details card. Hover or click to flip.`}
    >
      {/* FRONT SIDE */}
      <div
        className={`absolute inset-0 w-full h-full overflow-hidden [backface-visibility:hidden] [-webkit-backface-visibility:hidden] transition-[transform,opacity] duration-[700ms] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [@media(hover:hover)]:group-hover:[transform:rotateY(180deg)] [@media(hover:hover)]:group-hover:opacity-0 [@media(hover:hover)]:group-hover:z-0 [@media(hover:hover)]:group-hover:pointer-events-none bg-white border border-primary px-[25px] sm:px-[45px] py-[25px] sm:py-[40px] flex flex-col justify-between shadow-sm ${
          flipped
            ? "[transform:rotateY(180deg)] opacity-0 z-0 pointer-events-none"
            : "[transform:rotateY(0deg)] opacity-100 z-10 pointer-events-auto"
        }`}
      >
          {/* Faint Logo Watermark in Bottom-Right */}
          <div className="absolute right-[26px] bottom-[20px] w-[190px] h-[190px] sm:w-[275px] sm:h-[275px] overflow-hidden pointer-events-none">
            <Image
              src="/about-bg-logo.svg"
              alt=""
              width={170}
              height={210}
              className="w-full h-full object-contain opacity-50 object-bottom-right"
            />
          </div>

          {/* Top: Photo or Avatar */}
          <div className="relative">
            {member.isAvatar ? (
              <div className="w-[115px] h-[115px] sm:w-[160px] sm:h-[160px] md:w-[200px] md:h-[200px] rounded-full bg-primary flex items-center justify-center overflow-hidden">
                <CiUser className="text-white h-[85px] w-[85px] sm:h-[120px] sm:w-[120px] md:h-[150px] md:w-[150px]" />
              </div>
            ) : (
              <div className="w-[117px] h-[117px] sm:w-[160px] sm:h-[160px] md:w-[200px] md:h-[200px] border border-[#E8E8E8] rounded-full overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}
          </div>

          {/* Bottom: Name, Role & Circular Arrow Button */}
          <div className="relative flex items-end justify-between pt-4">
            <div>
              <h3 className="font-heading text-[28px] sm:text-[32px] text-primary">
                {member.name}
              </h3>
              <p className="text-lg text-primary font-normal mt-1">
                {member.role}
              </p>
            </div>

            {/* Arrow Icon in Circle Button */}
            <div
              className="w-[38px] h-[38px] rounded-full border border-black flex items-center justify-center text-black shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <FiArrowRight className="w-4 h-4 stroke-[1.5]" />
            </div>
          </div>
        </div>

      {/* BACK SIDE */}
      <div
        className={`absolute inset-0 w-full h-full overflow-hidden [backface-visibility:hidden] [-webkit-backface-visibility:hidden] transition-[transform,opacity] duration-[700ms] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [@media(hover:hover)]:group-hover:[transform:rotateY(0deg)] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:z-10 [@media(hover:hover)]:group-hover:pointer-events-auto bg-background border border-primary p-6 sm:p-8 flex flex-col justify-between text-left shadow-sm ${
          flipped
            ? "[transform:rotateY(0deg)] opacity-100 z-10 pointer-events-auto"
            : "[transform:rotateY(-180deg)] opacity-0 z-0 pointer-events-none"
        }`}
      >
          {member.back.kind === "contact" ? (
            <div>
              {/* Specialties Heading */}
              <h4 className="text-[18px] sm:text-[22px] md:text-[25px] font-semibold text-primary">
                {member.back.specialties}
              </h4>

              {/* Credentials */}
              <p className="text-[14px] sm:text-[18px] md:text-[20px] text-primary font-normal mt-[20px] sm:mt-[30px] md:mt-[40px]">
                {member.back.credentials}
              </p>

              {/* Email Link */}
              <Link
                href={`mailto:${member.back.email}`}
                className="text-[14px] sm:text-[18px] md:text-[20px] underline text-primary hover:text-secondary font-semibold mt-1 block"
                onClick={(e) => e.stopPropagation()}
              >
                {member.back.email}
              </Link>

              {/* Divider */}
              <span className="text-primary text-[20px] mt-[15px] sm:mt-[20px] mb-[20px] sm:mb-[30px] block">
                —
              </span>

              {/* Shared Office Info */}
              <p className="text-[14px] sm:text-[18px] md:text-[20px] font-semibold text-primary">
                Shared office info
              </p>
              <p className="text-[13px] sm:text-[16px] md:text-[20px] text-primary font-normal mt-2 leading-snug">
                {member.back.office}
              </p>
              <p className="text-[13px] sm:text-[16px] md:text-[20px] text-primary font-normal mt-2">
                Office:{" "}
                <Link
                  href={`tel:${member.back.phone.replace(/[^0-9]/g, "")}`}
                  className="font-semibold text-black hover:text-secondary underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {member.back.phone}
                </Link>
              </p>
              <p className="text-[13px] sm:text-[16px] md:text-[20px] mt-2 text-primary font-normal">
                Fax: <span className="font-semibold text-black">{member.back.fax}</span>
              </p>
            </div>
          ) : (
            <div className="h-full overflow-y-auto md:overflow-visible pr-1 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                {member.back.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[13px] sm:text-[14px] md:text-[15px] text-primary font-normal leading-[1.55]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="text-[13px] sm:text-[14px] md:text-[15px] text-primary leading-[1.55] pt-2 border-t border-primary/20">
                <span className="font-semibold">Fun fact:</span>{" "}
                {member.back.funFact}
              </p>
            </div>
          )}
      </div>
    </div>
  );
}

export function MeetTeamSection() {
  return (
    <section className="py-[60px] sm:py-[150px]">
      <Container>
        {/* Section Heading & Subtitle */}
        <div className="max-w-[624px]">
          <h2 className="font-heading md:text-[45px] text-[32px] text-primary mb-[30px]">
            Meet the Team
          </h2>
          <p className="text-base leading-[25px] text-black">
            Insurance is personal, and our dedicated team is here to make sure you
            always have someone friendly and knowledgeable to talk to. Whether
            you have a quick question about your billing or need to file a claim,
            we are here to help.
          </p>
        </div>

        {/* Team Cards Grid with 3D Flip Effect: 1 card per row on tablet and mobile (<1024px), 2 columns on lg (>=1024px) */}
        <div className="mt-[36px] sm:mt-[70px] grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {teamMembers.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>

        {/* Bottom Social Links */}
        <div className="mt-[100px] pb-[40px] sm:pb-0 sm:mt-[130px] flex flex-col items-center justify-center text-center">
          {/* Accent Line */}
          <div className="w-[90px] h-[2px] bg-primary mb-[20px]" />

          {/* Social Prompt */}
          <p className=" sm:text-[22px] font-medium leading-[25px] text-primary mb-[30px]">
            Connect with our team online
          </p>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-[12px]">
            <Link
              href="https://www.facebook.com/ChristianMartinezFarmersInsurance"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-primary hover:text-secondary transition-colors"
            >
              <IoLogoFacebook className="w-[52px] h-[52px]" />
            </Link>
            <Link
              href="https://www.instagram.com/christianmm.insuranceagent"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-primary hover:text-secondary transition-colors"
            >
              <FaSquareInstagram className="w-[48px] h-[48px]" />
            </Link>
            <Link
              href="https://www.tiktok.com/@christian.insuranceagent"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-primary hover:text-secondary transition-colors"
            >
              <AiFillTikTok className="w-[50px] h-[50px]" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
