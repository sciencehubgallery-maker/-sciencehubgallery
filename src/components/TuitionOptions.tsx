import React from 'react';
import { CheckCircle2, Sparkles, User, Users } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { useInView } from '../hooks/useInView';

export const TuitionOptions: React.FC = () => {
  const { content } = useAcademy();
  const tuitionPlans = content?.tuitionPlans ?? [];
  const { ref, isVisible } = useInView();

  return (
    <section id="tuition" className="relative min-h-[75vh] bg-white pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div
        ref={ref}
        className={`w-full px-4 transition-all duration-700 sm:px-6 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-blue-700 sm:text-4xl">
            Flexible Learning Formats Built for Results
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Choose between personalized 1-on-1 coaching or structured small group classes —
            both designed around measurable academic growth.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {tuitionPlans.map((plan) => {
            const isFeatured = Boolean(plan.featured);
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 transition-all duration-300 sm:p-10 ${
                  isFeatured
                    ? 'border-2 border-cyan-400 bg-navy-900 text-white shadow-2xl shadow-navy-900/20'
                    : 'border border-slate-200 bg-slate-50/75 text-navy-900 shadow-lg shadow-slate-200/60 hover:border-navy-700/30'
                }`}
              >
                {isFeatured && (
                  <div className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950 shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    <span>Best Value</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isFeatured
                          ? 'bg-cyan-400/15 text-cyan-300'
                          : 'bg-navy-900 text-gold-400'
                      }`}
                    >
                      {plan.id === 'one-on-one' ? (
                        <User className="h-6 w-6" />
                      ) : (
                        <Users className="h-6 w-6" />
                      )}
                    </div>
                    <div>
                      <p
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isFeatured ? 'text-cyan-300' : 'text-cyan-600'
                        }`}
                      >
                        {plan.badge}
                      </p>
                      <h3
                        className={`font-display text-2xl font-bold ${
                          isFeatured ? 'text-blue-300' : 'text-blue-700'
                        }`}
                      >
                        {plan.title}
                      </h3>
                    </div>
                  </div>

                  {/* Price display */}
                  <div
                    className={`mt-7 border-y py-5 ${
                      isFeatured ? 'border-white/15' : 'border-slate-200'
                    }`}
                  >
                    {plan.price && (
                      <div className="flex items-baseline gap-2">
                        <span
                          className={`font-display text-4xl font-bold sm:text-5xl ${
                            isFeatured ? 'text-gold-400' : 'text-navy-900'
                          }`}
                        >
                          {plan.price}
                        </span>
                        <span
                          className={`text-sm font-medium ${
                            isFeatured ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {plan.unit}
                        </span>
                      </div>
                    )}

                    {plan.additionalPrices && plan.additionalPrices.length > 0 && (
                      <div
                        className={`${plan.price ? 'mt-4 ' : ''}flex flex-wrap items-center gap-2.5`}
                      >
                        {plan.additionalPrices.map((ap, index) => (
                          <React.Fragment key={`${plan.id}-${ap.price}-${ap.unit}`}>
                            {index > 0 && (
                              <span
                                className={`text-xs font-bold uppercase tracking-wider ${
                                  isFeatured ? 'text-slate-300' : 'text-slate-500'
                                }`}
                              >
                                or
                              </span>
                            )}
                            <div
                              className={`inline-flex items-baseline gap-1.5 rounded-xl border px-3.5 py-2 ${
                                isFeatured
                                  ? 'border-cyan-400/30 bg-white/5 text-white'
                                  : 'border-slate-200 bg-white text-navy-900 shadow-xs'
                              }`}
                            >
                              <span
                                className={`font-display text-lg font-bold ${
                                  isFeatured ? 'text-cyan-300' : 'text-navy-900'
                                }`}
                              >
                                {ap.price}
                              </span>
                              <span
                                className={`text-xs font-medium uppercase tracking-wide ${
                                  isFeatured ? 'text-slate-300' : 'text-slate-600'
                                }`}
                              >
                                {ap.unit}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Feature list */}
                  <ul className="mt-7 space-y-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm sm:text-base">
                        <CheckCircle2
                          className={`mt-0.5 h-5 w-5 shrink-0 ${
                            isFeatured ? 'text-cyan-400' : 'text-cyan-600'
                          }`}
                        />
                        <span className={isFeatured ? 'text-slate-200' : 'text-slate-700'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
