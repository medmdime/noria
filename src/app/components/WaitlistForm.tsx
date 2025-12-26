import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { supabase } from "../../lib/supabase";
import {
  getCountries,
  getCurrencies,
  popularCurrencies,
} from "../../lib/countries";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { cn } from "./ui/utils";

interface WaitlistFormProps {
  onSuccess?: () => void;
}

export function WaitlistForm({ onSuccess }: WaitlistFormProps) {
  const { t, i18n } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  // NEW: State to manage the calendar popover opening/closing
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const defaultLanguage = (
    ["fr", "en", "es"].includes(i18n.language) ? i18n.language : "en"
  ) as "fr" | "en" | "es";

  const schema = z.object({
    first_name: z
      .string(t("waitlist.errors.required"))
      .min(1, t("waitlist.errors.required")),
    last_name: z
      .string(t("waitlist.errors.required"))
      .min(1, t("waitlist.errors.required")),
    email: z
      .string(t("waitlist.errors.required"))
      .min(1, t("waitlist.errors.required"))
      .email(t("waitlist.errors.email")),
    date_of_birth: z
      .string(t("waitlist.errors.required"))
      .min(1, t("waitlist.errors.required")),
    country: z
      .string(t("waitlist.errors.required"))
      .min(1, t("waitlist.errors.required")),
    language: z.enum(["fr", "en", "es"]),
    currency: z
      .string(t("waitlist.errors.required"))
      .min(1, t("waitlist.errors.required")),
    terms_accepted: z.boolean().refine((val) => val === true, {
      message: t("waitlist.errors.terms") || "Terms must be accepted",
    }),
  });

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      language: defaultLanguage,
      terms_accepted: false,
    },
  });

  const countries = getCountries();
  const currencies = getCurrencies();
  const termsAccepted = watch("terms_accepted");

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("waitlist").insert([
        {
          first_name: data.first_name,
          last_name: data.last_name,
          email: data.email,
          date_of_birth: data.date_of_birth,
          country: data.country,
          language: data.language,
          currency: data.currency,
          terms_accepted: data.terms_accepted,
        },
      ]);

      if (error?.message?.includes("waitlist_email_key")) {
        toast.error(
          t("waitlist.errors.emailExists") || "Email already registered",
          {
            style: { color: "black" },
            descriptionClassName: "text-black",
          }
        );
        setIsSubmitting(false);
        return;
      }

      toast.success(t("waitlist.successTitle"), {
        description: () => (
          <p className=" text-black">{t("waitlist.successMessage")}</p>
        ),
      });

      reset();
      onSuccess?.();
    } catch (error: any) {
      toast.error("Error", {
        description:
          error.message || "An error occurred while submitting the form.",
        style: { color: "#fff" },
        descriptionClassName: "text-black",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 max-w-2xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label
            htmlFor="first_name"
            className={errors.first_name ? "text-red-600" : ""}
          >
            {t("waitlist.firstName")}
          </Label>
          <Input
            id="first_name"
            {...register("first_name")}
            placeholder={t("waitlist.firstName")}
            aria-invalid={!!errors.first_name}
            className={errors.first_name ? "border-red-600" : ""}
          />
          {errors.first_name && (
            <p className="text-sm text-red-600">{errors.first_name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="last_name"
            className={errors.last_name ? "text-red-600" : ""}
          >
            {t("waitlist.lastName")}
          </Label>
          <Input
            id="last_name"
            {...register("last_name")}
            placeholder={t("waitlist.lastName")}
            aria-invalid={!!errors.last_name}
            className={errors.last_name ? "border-red-600" : ""}
          />
          {errors.last_name && (
            <p className="text-sm text-red-600">{errors.last_name.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className={errors.email ? "text-red-600" : ""}>
          {t("waitlist.email")}
        </Label>
        <Input
          id="email"
          type="email"
          {...register("email")}
          placeholder={t("waitlist.email")}
          aria-invalid={!!errors.email}
          className={errors.email ? "border-red-600" : ""}
        />
        {errors.email && (
          <p className="text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="date_of_birth"
          className={errors.date_of_birth ? "text-red-600" : ""}
        >
          {t("waitlist.dateOfBirth")}
        </Label>
        <Controller
          control={control}
          name="date_of_birth"
          render={({ field }) => (
            <Popover
              modal
              open={isCalendarOpen}
              onOpenChange={setIsCalendarOpen}
            >
              <PopoverTrigger asChild>
                <div
                  className={cn(
                    "flex h-9 w-full min-w-0 rounded-md border border-input bg-input-background dark:bg-input/30 px-3 py-1 text-base transition-[color,box-shadow] outline-none md:text-sm",

                    "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",

                    "items-center cursor-pointer",

                    !field.value && "text-muted-foreground",

                    errors.date_of_birth &&
                      "border-destructive ring-destructive/20 dark:ring-destructive/40 ring-[3px]"
                  )}
                >
                  {field.value ? (
                    format(new Date(field.value), "PPP")
                  ) : (
                    <span>{t("waitlist.dateOfBirth")}</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={
                    field.value
                      ? new Date(field.value + "T00:00:00")
                      : undefined
                  }
                  onSelect={(date) => {
                    if (date) {
                      field.onChange(format(date, "yyyy-MM-dd"));
                      setIsCalendarOpen(false); // Close calendar on select
                    }
                  }}
                  disabled={(date) =>
                    date > new Date() || date < new Date("1900-01-01")
                  }
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          )}
        />
        {errors.date_of_birth && (
          <p className="text-sm text-red-600">{errors.date_of_birth.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label
            htmlFor="country"
            className={errors.country ? "text-red-600" : ""}
          >
            {t("waitlist.country")}
          </Label>
          <Controller
            control={control}
            name="country"
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger
                  aria-invalid={!!errors.country}
                  className={
                    errors.country ? "border-red-600 focus:ring-red-600" : ""
                  }
                >
                  <SelectValue placeholder={t("waitlist.country")} />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      {country.flag} {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.country && (
            <p className="text-sm text-red-600">{errors.country.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="language"
            className={errors.language ? "text-red-600" : ""}
          >
            {t("waitlist.language")}
          </Label>
          <Controller
            control={control}
            name="language"
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger
                  aria-invalid={!!errors.language}
                  className={
                    errors.language ? "border-red-600 focus:ring-red-600" : ""
                  }
                >
                  <SelectValue placeholder={t("waitlist.language")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.language && (
            <p className="text-sm text-red-600">{errors.language.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="currency"
          className={errors.currency ? "text-red-600" : ""}
        >
          {t("waitlist.currency")}
        </Label>
        <Controller
          control={control}
          name="currency"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger
                aria-invalid={!!errors.currency}
                className={
                  errors.currency ? "border-red-600 focus:ring-red-600" : ""
                }
              >
                <SelectValue placeholder={t("waitlist.currency")} />
              </SelectTrigger>
              <SelectContent>
                <div className="px-2 py-1.5 text-sm font-semibold text-slate-500">
                  Popular
                </div>
                {currencies
                  .filter((c) => popularCurrencies.includes(c.code))
                  .map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.code} - {currency.name} ({currency.symbol})
                    </SelectItem>
                  ))}
                <div className="px-2 py-1.5 text-sm font-semibold text-slate-500 border-t mt-2 pt-2">
                  All Currencies
                </div>
                {currencies
                  .filter((c) => !popularCurrencies.includes(c.code))
                  .map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.code} - {currency.name} ({currency.symbol})
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.currency && (
          <p className="text-sm text-red-600">{errors.currency.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-start space-x-2">
          <Controller
            control={control}
            name="terms_accepted"
            render={({ field }) => (
              <Checkbox
                id="terms_accepted"
                checked={field.value}
                onCheckedChange={field.onChange}
                aria-invalid={!!errors.terms_accepted}
              />
            )}
          />
          <Label
            htmlFor="terms_accepted"
            className={`text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
              errors.terms_accepted ? "text-red-600" : ""
            }`}
          >
            {t("waitlist.terms")}
          </Label>
        </div>
        {errors.terms_accepted && (
          <p className="text-sm text-red-600">
            {errors.terms_accepted.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting || !termsAccepted}
        className="w-full"
      >
        {isSubmitting ? "Submitting..." : t("waitlist.submit")}
      </Button>
    </form>
  );
}
