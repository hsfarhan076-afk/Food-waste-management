import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Globe2, HeartHandshake, Target } from 'lucide-react';
import { APP_IMAGES } from '../data/seedData';
import { FoodImage } from '../components/FoodImage';

export function AboutPage() {
  return (
    <div>
      {/* Hero / Story Split */}
      <section className="bg-white border-b border-[#E2EBE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#15803D] mb-3">About FreshGuard</p>
              <h1
                className="font-bold text-[#0F2E1D] tracking-tight leading-[1.15] text-balance"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
              >
                Practical tools to keep good food on plates and out of landfills.
              </h1>
              <p className="mt-5 text-base text-[#445C4E] leading-relaxed">
                Nearly one-third of all food produced worldwide goes uneaten—wasting freshwater,
                farmland, household budgets, and generating avoidable greenhouse emissions. Most
                spoilage happens quietly because expiration dates are forgotten at the back of
                refrigerators and pantry shelves.
              </p>
              <p className="mt-4 text-base text-[#445C4E] leading-relaxed">
                FreshGuard brings simple inventory visibility, early expiry alerts, and local
                surplus food sharing together so families, cafés, and neighborhood pantries can
                take action while food is still fresh and nutritious.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#E2EBE5] bg-[#EFF6F1]">
                <FoodImage
                  src={APP_IMAGES.about}
                  alt="Community food hub volunteers sorting fresh harvested produce and reusable glass pantry jars in a sunlit greenhouse"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-[#E2EBE5] p-8">
            <div className="w-10 h-10 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center mb-5">
              <Target className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-bold text-[#0F2E1D]">Our Mission</h2>
            <p className="mt-3 text-sm sm:text-base text-[#445C4E] leading-relaxed">
              Equip every household, kitchen manager, and community food hub with clear, effortless
              expiry tracking and direct donation tools that cut preventable food waste in half
              while conserving water, energy, and grocery resources.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#E2EBE5] p-8">
            <div className="w-10 h-10 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center mb-5">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-bold text-[#0F2E1D]">Our Vision</h2>
            <p className="mt-3 text-sm sm:text-base text-[#445C4E] leading-relaxed">
              Resilient local food systems where surplus fresh food flows seamlessly to neighbors
              who need it, expiration dates are actively managed rather than overlooked, and
              resource stewardship is a natural daily habit.
            </p>
          </div>
        </div>

        {/* Why It Matters */}
        <div className="mt-10 bg-[#0F2E1D] text-white rounded-xl p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold tracking-tight">
                Why food waste reduction matters every single day
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#C3DACB] leading-relaxed">
                Every kilogram of food rescued preserves the agricultural inputs required to grow,
                harvest, refrigerate, and transport it. By pairing accurate shelf-life awareness
                with neighborhood donations, small everyday habits scale into measurable climate
                and community impact.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#16442A] border border-[#245A3B]">
                <Globe2 className="w-5 h-5 text-[#86EFAC] mb-2" aria-hidden="true" />
                <p className="text-2xl font-bold font-mono tabular-nums">2.5 kg</p>
                <p className="mt-1 text-xs text-[#C3DACB]">
                  CO₂e avoided per 1 kg of rescued food
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#16442A] border border-[#245A3B]">
                <HeartHandshake className="w-5 h-5 text-[#86EFAC] mb-2" aria-hidden="true" />
                <p className="text-2xl font-bold font-mono tabular-nums">100%</p>
                <p className="mt-1 text-xs text-[#C3DACB]">
                  Direct neighborhood donation visibility
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#245A3B] flex flex-wrap items-center gap-4">
            <Link
              to="/donations"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F2E1D] bg-white hover:bg-[#EFF6F1] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Explore Food Donations</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white border border-[#3B7454] hover:bg-[#16442A] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Partner With Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
