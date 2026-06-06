/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChefHat, Compass, Flame, ShieldCheck, Sparkles, Smile } from 'lucide-react';

export const StoryView: React.FC = () => {
  const values = [
    {
      icon: Flame,
      title: 'Our Raw Integrity',
      desc: 'We never hide behind chemical vapors, industrial ovens, or frozen storage boxes. If it is not raw pasture-raised brisket smoked over natural seasoned oakwood, it is not Smook.',
    },
    {
      icon: ChefHat,
      title: 'The Artisans of Smoke',
      desc: 'Every pitmaster at Smook has served their time stoking outdoor fires. Flavor is not about a cookbook; it is an intuitive understanding of the heat, fuel, fat, and muscle.',
    },
    {
      icon: ShieldCheck,
      title: 'Backyard Heritage',
      desc: 'Our enterprise started in 2018 in a tiny backyard with a hand-welded oil barrel smokers. Though our scales grow, we protect that rugged, authentic local block party identity.',
    },
  ];

  return (
    <div className="relative pt-24 pb-24 md:pb-12 max-w-7xl mx-auto px-6 text-left" id="story-view-container">
      
      {/* Immersive Intro Banner with background */}
      <div className="relative rounded-3xl overflow-hidden min-h-[350px] flex items-center justify-center p-6 md:p-12 mb-12">
        <div className="absolute inset-0 bg-[#0c0c0c]">
          <div 
            className="absolute inset-0 opacity-25 mix-blend-luminosity bg-cover bg-center"
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBMfjQwmRCecjb6OZcw-COGuKM5zI_RqJT5tBLqQAof9nSIsHcAaIZ0FHtRhhuXGpkJifM62_AGN9XzKGHEVoneKIlsw7vS_UZV2bq144v3KJC79eSfSAnfXnn6MubH3Cy67t_jWfGHyEbo3TAA4DAH1Ww9dNpkc8LoJKGunqa5hqPVCXnlNmqzjoHtc04uX5RqHaEk7P7PzylYF-qhc7ZJ2_4KUhToiT48iCZdl-LPgSMwDo6QOgYK8JRK__uZivUCM6MmqXzuwI8')` 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-black/80 to-[#0d0d0d]" />
        </div>

        <div className="relative text-center max-w-2xl space-y-4 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-brand-primary text-[10px] font-headline font-bold uppercase tracking-widest mx-auto">
            <Sparkles className="w-3 h-3 animate-pulse" /> From Spark To Smoke
          </div>
          <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            OUR BACKYARD HISTORY
          </h1>
          <p className="text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">
            In 2018, we sparked a fire in a tiny backyard smoker. That tiny spark grew into the legendary urban burger revolution that is Smook.
          </p>
        </div>
      </div>

      {/* Main Column Grid details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16" id="story-narrative-bento">
        
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">The Pit Legend</span>
          <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-white">
            WE FUSE ANCIENT OAK-FIRE SMOKE WITH MODERN URBAN SPIRIT.
          </h2>
          <div className="h-1 w-12 bg-brand-orange rounded-full" />
          
          <p className="text-on-surface-variant font-sans text-sm leading-relaxed">
            Smook wasn’t designed to fit inside sanitised mall food kiosks or pre-packed plastic trays. We believe that burgers are a form of culinary rebellion. It requires temperature control, understanding caramelized browning, and patience.
          </p>
          <p className="text-on-surface-variant font-sans text-sm leading-relaxed">
            Every morning before sunrise, our brioche bakery fires up the deck ovens, and our pitmasters inspect the grain lines of fresh oak logs. Each piece of meat is custom selected, hand pressured in premium portions, and grilled over an active charcoal fireplace. That attention to craftsmanship is what makes Smook a playground for serious food lovers.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/5">
            <div>
              <span className="text-2xl font-headline font-extrabold text-brand-primary">100%</span>
              <p className="text-neutral-400 text-xs mt-1 font-sans font-medium">Real Woodsmoke Fuel</p>
            </div>
            <div>
              <span className="text-2xl font-headline font-extrabold text-brand-orange">Zero</span>
              <p className="text-neutral-400 text-xs mt-1 font-sans font-medium">Artificial Preservatives</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex justify-center">
          <div className="relative max-w-[360px] group w-full">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-orange to-brand-primary rounded-2xl blur opacity-25 group-hover:opacity-35 transition duration-500" />
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-surface-container-low shadow-2xl p-4">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAp6EIJAoc9VhozZ3rBjSr4uDXozd-QdKZbg-1-ClJ6ea2ntvLL-uVnxa2lhelgeSN6I-Hgv6clkdMxhwKY9xdun2gW4Kj2Yanfpwg5Fm1aIwa88Yc4CMmHkfdsnP0vhmTzvuDdXNukJB5Fbrou8FuX5sIzITUuVEnlj20-MlTUDQY1YEV8iycbIIAZO1XXSbnu9gZrGZnrZZMRK5TNGsYHVRNTiytUklMkz-Ca_wrGUEUEqgkGXeffEgBage96s0rFYf1RUzdUieY" 
                alt="Wood fire smoke preparation" 
                referrerPolicy="no-referrer"
                className="w-full h-[240px] object-cover rounded-xl"
              />
              <div className="mt-4 text-center">
                <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-500">GRILLHOUSE SNAPSHOT</span>
                <p className="text-white font-headline text-xs font-bold mt-1">Stoking the embers daily in Block Phase 5</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Pillars details list */}
      <div className="space-y-4 mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Our Code of cooking</span>
        <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-white">THE FELLOWSHIP VALUES</h2>
        <div className="h-0.5 w-8 bg-brand-orange mx-auto mt-2" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {values.map((v, idx) => {
          const ValIcon = v.icon;
          return (
            <div 
              key={idx} 
              className="p-6 rounded-2xl bg-surface-container-low border border-white/5 hover:border-brand-primary/20 transition-all duration-300 space-y-4 text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary border border-brand-primary/20">
                <ValIcon className="w-5 h-5" />
              </div>
              <h3 className="font-headline font-bold text-base text-white">{v.title}</h3>
              <p className="text-neutral-400 text-xs font-sans leading-relaxed">{v.desc}</p>
            </div>
          );
        })}
      </div>

    </div>
  );
};
