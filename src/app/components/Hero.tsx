import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useTranslation } from "react-i18next";

interface HeroProps {
  onOpenWaitlist: () => void;
}

export function Hero({ onOpenWaitlist }: HeroProps) {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-slate-50 opacity-60" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
              {t("hero.badge")}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-slate-900">
              {t("hero.title")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                {t("hero.titleHighlight")}
              </span>
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed">
              {t("hero.subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onOpenWaitlist}
                className="group px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:shadow-lg flex items-center justify-center gap-2"
              >
                {t("hero.cta")}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-slate-200">
              <div>
                <div className="text-3xl text-blue-600">
                  {t("hero.stats.simple")}
                </div>
                <div className="text-sm text-slate-600 mt-1">
                  {t("hero.stats.simpleDesc")}
                </div>
              </div>
              <div>
                <div className="text-3xl text-cyan-600">
                  {t("hero.stats.clear")}
                </div>
                <div className="text-sm text-slate-600 mt-1">
                  {t("hero.stats.clearDesc")}
                </div>
              </div>
              <div>
                <div className="text-3xl text-slate-700">
                  {t("hero.stats.serene")}
                </div>
                <div className="text-sm text-slate-600 mt-1">
                  {t("hero.stats.sereneDesc")}
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative lg:h-[600px] h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl opacity-10" />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1574884280706-7342ca3d4231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwbWluaW1hbCUyMGZpbmFuY2V8ZW58MXx8fHwxNzY2MDAyNzgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Finances calmes et claires"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
