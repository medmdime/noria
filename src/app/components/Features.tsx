import { Sparkles, Circle, Check } from "lucide-react";
import { useTranslation } from 'react-i18next';

export function Features() {
  const { t } = useTranslation();
  
  const features = [
    {
      icon: Circle,
      title: t('features.feature1.title'),
      description: t('features.feature1.description'),
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Check,
      title: t('features.feature2.title'),
      description: t('features.feature2.description'),
      color: "from-cyan-500 to-cyan-600"
    },
    {
      icon: Sparkles,
      title: t('features.feature3.title'),
      description: t('features.feature3.description'),
      color: "from-slate-600 to-slate-700"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl text-slate-900 mb-4">
            {t('features.title')}
          </h2>
          <p className="text-lg text-slate-600">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group relative p-8 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all border border-slate-200"
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover decoration */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-200 rounded-2xl transition-colors" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}