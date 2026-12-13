import Image from "next/image";
import { Sparkles, Trees, Utensils, Waves, Check } from "lucide-react";
import { EXPERIENCES, FACILITIES, RESORT } from "@/data/resort";
import { HeroSection } from "@/components/HeroSection";
import { AmbientMarquee, Reveal } from "@/components/MotionPrimitives";
import { RoomShowcase } from "@/components/RoomShowcase";
import { DayRhythm } from "@/components/DayRhythm";
import { HomeGalleryPreview } from "@/components/HomeGalleryPreview";
import { TourismExplorer } from "@/components/TourismExplorer";
import { FaqSection } from "@/components/FaqSection";

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO SLIDER */}
      <HeroSection />

      {/* AMBIENT MARQUEE */}
      <AmbientMarquee />

      {/* 01 · THE SANCTUARY */}
      <section id="sanctuary" className="grid grid-cols-1 lg:grid-cols-2">
        <div className="bg-[#F2EFE7] text-[#162219] px-6 sm:px-12 lg:px-16 py-20 sm:py-24 flex flex-col justify-center">
          <Reveal className="max-w-xl space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#4A584D] font-medium">
              01 · The Sanctuary
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08]">
              Rooted in stillness,{" "}
              <span className="italic font-normal text-[#3B4E3F]">
                shaped by the lake.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A584D] leading-relaxed">
              {RESORT.about}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-[#162219]/15">
              <div className="space-y-2">
                <Waves className="w-5 h-5 text-[#2A3D30]" />
                <h3 className="font-serif text-xl font-medium">Lakefront Calm</h3>
                <p className="text-xs text-[#4A584D] leading-relaxed">
                  Private balconies and porches facing calm waters and palms.
                </p>
              </div>
              <div className="space-y-2">
                <Utensils className="w-5 h-5 text-[#2A3D30]" />
                <h3 className="font-serif text-xl font-medium">Home Kitchen</h3>
                <p className="text-xs text-[#4A584D] leading-relaxed">
                  Traditional Asian &amp; vegetarian dishes, fresh morning fruit.
                </p>
              </div>
              <div className="space-y-2">
                <Trees className="w-5 h-5 text-[#2A3D30]" />
                <h3 className="font-serif text-xl font-medium">Doorstep Wilds</h3>
                <p className="text-xs text-[#4A584D] leading-relaxed">
                  Coastal wetlands right next door and Yala a short drive east.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative min-h-[440px] lg:min-h-[620px] bg-[#1B2A20] flex items-center justify-center p-6 sm:p-12 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(196,164,106,0.14),transparent_60%)] pointer-events-none" />
          <Reveal
            delay={0.12}
            className="relative w-full max-w-md aspect-[4/5] rounded-t-[14rem] rounded-b-3xl overflow-hidden border border-[#F2EFE7]/20 shadow-2xl group"
          >
            <Image
              src="/images/booking/exterior-night/928555089.jpg"
              alt="Ruhunumaya wooden cottage illuminated at dusk"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111A14]/85 via-[#111A14]/15 to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 text-[#F2EFE7] space-y-1.5">
              <p className="font-serif text-3xl leading-tight">
                Unhurried evenings.{" "}
                <span className="italic text-[#C4A46A]">Natural warmth.</span>
              </p>
              <p className="text-xs text-[#E6E0D3]/85">
                Udara Mawatha, Pallemalala — where coastal breezes meet quiet waters.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AT-A-GLANCE METRICS BAND */}
      <section className="bg-[#1B2A20] border-y border-[#F2EFE7]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <Reveal className="space-y-1">
            <p className="font-serif text-3xl sm:text-4xl text-[#F2EFE7]">0 m</p>
            <p className="text-xs uppercase tracking-[0.16em] text-[#8FA38B]">
              Bundala National Park
            </p>
          </Reveal>
          <Reveal delay={0.08} className="space-y-1 lg:border-l lg:border-[#F2EFE7]/10 lg:pl-8">
            <p className="font-serif text-3xl sm:text-4xl text-[#C4A46A]">10 / 10</p>
            <p className="text-xs uppercase tracking-[0.16em] text-[#8FA38B]">
              Exceptional Guest Rating
            </p>
          </Reveal>
          <Reveal delay={0.16} className="space-y-1 lg:border-l lg:border-[#F2EFE7]/10 lg:pl-8">
            <p className="font-serif text-3xl sm:text-4xl text-[#F2EFE7]">4</p>
            <p className="text-xs uppercase tracking-[0.16em] text-[#8FA38B]">
              Cabanas &amp; Lake Cottages
            </p>
          </Reveal>
          <Reveal delay={0.24} className="space-y-1 lg:border-l lg:border-[#F2EFE7]/10 lg:pl-8">
            <p className="font-serif text-3xl sm:text-4xl text-[#F2EFE7]">24 hrs</p>
            <p className="text-xs uppercase tracking-[0.16em] text-[#8FA38B]">
              Front Desk &amp; Free Shuttle
            </p>
          </Reveal>
        </div>
      </section>

      {/* 02 · ROOMS & CABANAS */}
      <RoomShowcase />

      {/* 03 · EXPERIENCES */}
      <section id="experiences" className="relative py-20 sm:py-28 bg-[#111A14] overflow-hidden">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(196,164,106,0.06),transparent_65%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          <Reveal className="max-w-xl space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C4A46A]">
              03 · Experiences
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F2EFE7] leading-[1.08]">
              Days shaped by water,{" "}
              <span className="italic text-[#8FA38B]">birds, and open sky.</span>
            </h2>
          </Reveal>

          <div className="space-y-24">
            {EXPERIENCES.map((exp, i) => {
              const reversed = i % 2 === 1;
              return (
                <div
                  key={exp.number}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  <Reveal
                    className={`lg:col-span-6 space-y-5 relative ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <span className="font-serif text-7xl sm:text-8xl text-[#F2EFE7]/6 select-none absolute -top-10 -left-2 pointer-events-none">
                      {exp.number}
                    </span>
                    <div className="relative space-y-4">
                      <div className="inline-flex items-center gap-3">
                        <span className="h-px w-6 bg-[#C4A46A]" />
                        <span className="text-xs uppercase tracking-[0.22em] text-[#C4A46A]">
                          {exp.eyebrow}
                        </span>
                      </div>
                      <h3 className="font-serif text-3xl sm:text-4xl text-[#F2EFE7] leading-tight">
                        {exp.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#B5BEB4] leading-relaxed">
                        {exp.description}
                      </p>
                      <ul className="space-y-2 pt-2">
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2.5 text-sm text-[#F2EFE7]/90"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#C4A46A] shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  <Reveal
                    delay={0.12}
                    className={`lg:col-span-6 grid grid-cols-12 gap-4 items-center ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="col-span-8 relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#F2EFE7]/15 shadow-2xl group">
                      <Image
                        src={exp.image}
                        alt={exp.title}
                        fill
                        sizes="(max-width: 1024px) 66vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="col-span-4 relative aspect-[3/4] rounded-t-full rounded-b-2xl overflow-hidden border border-[#F2EFE7]/15 mt-14 shadow-xl group">
                      <Image
                        src={exp.secondaryImage}
                        alt={`${exp.title} detail`}
                        fill
                        sizes="(max-width: 1024px) 33vw, 18vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE DAWN-TO-DUSK STAY RHYTHM */}
      <DayRhythm />

      {/* 04 · PHOTO JOURNAL (10 IMAGES + LIGHTBOX + VIEW ALL) */}
      <HomeGalleryPreview />

      {/* 05 · LOCATION, TOURISM EXPLORER & GOOGLE MAP */}
      <TourismExplorer />

      {/* RESORT FACILITIES BAND */}
      <section className="py-16 bg-[#E6E0D3] text-[#162219] border-t border-[#162219]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-serif text-2xl sm:text-3xl">
              Included Facilities &amp; Services
            </h3>
            <p className="text-xs uppercase tracking-[0.2em] text-[#4A584D]">
              On-site amenities
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {FACILITIES.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl bg-[#F2EFE7]/75 px-4 py-3 text-xs sm:text-sm text-[#162219] border border-[#162219]/8"
              >
                <Check className="w-4 h-4 text-[#2A3D30] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · FAQ SECTION */}
      <FaqSection />
    </div>
  );
}
