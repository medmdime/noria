import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useTranslation } from 'react-i18next';

export function HowItWorks() {
  const { t } = useTranslation();
  
  const steps = [
    {
      number: "01",
      title: t('howItWorks.step1.title'),
      description: t('howItWorks.step1.description')
    },
    {
      number: "02",
      title: t('howItWorks.step2.title'),
      description: t('howItWorks.step2.description')
    },
    {
      number: "03",
      title: t('howItWorks.step3.title'),
      description: t('howItWorks.step3.description')
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl opacity-10 blur-2xl" />
            <div className="relative">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1683578030752-241661da493d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHdoZWVsJTIwZmxvd3xlbnwxfHx8fDE3NjYwMDI3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Roue qui avance avec fluidité"
                className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-12 order-1 lg:order-2">
            <div>
              <h2 className="text-3xl sm:text-4xl text-slate-900 mb-4">
                {t('howItWorks.title')}
              </h2>
              <p className="text-lg text-slate-600">
                {t('howItWorks.subtitle')}
              </p>
            </div>

            {steps.map((step, index) => (
              <div key={index} className="flex gap-6 group">
                {/* Number */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                    <span className="text-xl text-white">{step.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="pt-2">
                  <h3 className="text-xl text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}