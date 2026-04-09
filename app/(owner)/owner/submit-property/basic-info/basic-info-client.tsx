"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { MaterialIcon } from "@/components/dar-co/material-icon";
import { SubmitPropertyStepper } from "@/components/dar-co/owner/submit-property-steps";
import { PinLocationMap } from "@/components/dar-co/owner/pin-location-map";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type BasicInfoFormValues = {
  propertyTitle: string;
  listingType: string;
  propertyType: string;
  price: string;
  currency: string;
  priceNegotiable: boolean | null;
  city: string;
  neighborhood: string;
  exactAddress: string;
  hideAddress: boolean;
};

const STORAGE_KEY = "darak-owner-submit-property-basic-info";

const DEFAULT_VALUES: BasicInfoFormValues = {
  propertyTitle: "",
  listingType: "Sale",
  propertyType: "Villa",
  price: "",
  currency: "MAD",
  priceNegotiable: null,
  city: "Marrakech",
  neighborhood: "",
  exactAddress: "",
  hideAddress: false,
};

function persistBasicInfoDraft(values: BasicInfoFormValues) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(values));
}

function FieldLabel({
  children,
  htmlFor,
}: {
  children: React.ReactNode;
  htmlFor: string;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-primary">
      {children}
    </label>
  );
}

const ID = {
  propertyTitle: "submit-basic-property-title",
  listingType: "submit-basic-listing-type",
  propertyType: "submit-basic-property-type",
  price: "submit-basic-price",
  currency: "submit-basic-currency",
  city: "submit-basic-city",
  neighborhood: "submit-basic-neighborhood",
  exactAddress: "submit-basic-exact-address",
  hideAddress: "submit-basic-hide-address",
  priceNegotiableLabel: "submit-basic-price-negotiable-label",
} as const;

const INPUT =
  "h-14 w-full rounded-xl border border-black/10 bg-white px-4 text-sm font-semibold text-on-surface outline-none transition-all placeholder:text-outline/70 shadow-sm focus:border-primary/20 focus:ring-2 focus:ring-primary/15";

export function OwnerSubmitPropertyBasicInfoClient() {
  const router = useRouter();
  const { register, control, handleSubmit, reset, watch, setValue } = useForm<BasicInfoFormValues>({
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<BasicInfoFormValues>;
      reset({ ...DEFAULT_VALUES, ...parsed });
    } catch {
      /* ignore corrupt storage */
    }
  }, [reset]);

  const city = watch("city");
  const priceNegotiable = watch("priceNegotiable");

  const saveDraft = handleSubmit((data) => {
    persistBasicInfoDraft(data);
  });

  const continueToDetails = handleSubmit((data) => {
    persistBasicInfoDraft(data);
    router.push("/owner/submit-property/details");
  });

  return (
    <div className="space-y-8">
      <SubmitPropertyStepper current="basic-info" />

      <form className="space-y-8" onSubmit={continueToDetails} noValidate>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <section className="rounded-xl border border-black/10 bg-white p-8 shadow-sm">
              <h2 className="mb-8 font-headline text-2xl font-extrabold tracking-tight text-primary">
                Core Information
              </h2>

              <div className="space-y-6">
                <div>
                  <FieldLabel htmlFor={ID.propertyTitle}>Property Title</FieldLabel>
                  <input
                    id={ID.propertyTitle}
                    className={INPUT}
                    placeholder="e.g. Modern Villa with Infinity Pool"
                    type="text"
                    autoComplete="off"
                    {...register("propertyTitle")}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor={ID.listingType}>Listing Type</FieldLabel>
                    <Controller
                      name="listingType"
                      control={control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger id={ID.listingType} ref={field.ref}>
                            <SelectValue placeholder="Select listing type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Sale">Sale</SelectItem>
                            <SelectItem value="Rent">Rent</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor={ID.propertyType}>Property Type</FieldLabel>
                    <Controller
                      name="propertyType"
                      control={control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger id={ID.propertyType} ref={field.ref}>
                            <SelectValue placeholder="Select property type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Villa">Villa</SelectItem>
                            <SelectItem value="Riad">Riad</SelectItem>
                            <SelectItem value="Apartment">Apartment</SelectItem>
                            <SelectItem value="Penthouse">Penthouse</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor={ID.price}>Price</FieldLabel>
                    <input
                      id={ID.price}
                      className={INPUT}
                      placeholder="Enter amount"
                      type="number"
                      inputMode="decimal"
                      {...register("price")}
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor={ID.currency}>Currency</FieldLabel>
                    <Controller
                      name="currency"
                      control={control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger id={ID.currency} ref={field.ref}>
                            <SelectValue placeholder="Currency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="MAD">MAD</SelectItem>
                            <SelectItem value="USD">USD</SelectItem>
                            <SelectItem value="EUR">EUR</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                </div>

                <div
                  className="flex flex-col gap-4 rounded-xl border border-black/10 bg-surface-container-highest/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                  role="group"
                  aria-labelledby={ID.priceNegotiableLabel}
                >
                  <span
                    id={ID.priceNegotiableLabel}
                    className="text-sm font-semibold text-primary"
                  >
                    Is the price negotiable?
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-pressed={priceNegotiable === true}
                      aria-label="Yes, price is negotiable"
                      onClick={() =>
                        setValue("priceNegotiable", true, { shouldDirty: true, shouldTouch: true })
                      }
                      className={
                        priceNegotiable === true
                          ? "rounded-full bg-primary px-6 py-2 text-sm font-extrabold text-on-primary shadow-sm ring-2 ring-primary/30 ring-offset-2 ring-offset-surface-container-highest/50"
                          : "rounded-full bg-surface-container-high px-6 py-2 text-sm font-extrabold text-on-surface-variant transition-colors hover:bg-surface-container-high/80"
                      }
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      aria-pressed={priceNegotiable === false}
                      aria-label="No, price is not negotiable"
                      onClick={() =>
                        setValue("priceNegotiable", false, {
                          shouldDirty: true,
                          shouldTouch: true,
                        })
                      }
                      className={
                        priceNegotiable === false
                          ? "rounded-full bg-primary px-6 py-2 text-sm font-extrabold text-on-primary shadow-sm ring-2 ring-primary/30 ring-offset-2 ring-offset-surface-container-highest/50"
                          : "rounded-full bg-surface-container-high px-6 py-2 text-sm font-extrabold text-on-surface-variant transition-colors hover:bg-surface-container-high/80"
                      }
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-black/10 bg-white p-8 shadow-sm">
              <h2 className="mb-8 font-headline text-2xl font-extrabold tracking-tight text-primary">
                Location Details
              </h2>

              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor={ID.city}>City</FieldLabel>
                    <Controller
                      name="city"
                      control={control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger id={ID.city} ref={field.ref}>
                            <SelectValue placeholder="Select city" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Marrakech">Marrakech</SelectItem>
                            <SelectItem value="Casablanca">Casablanca</SelectItem>
                            <SelectItem value="Agadir">Agadir</SelectItem>
                            <SelectItem value="Tangier">Tangier</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor={ID.neighborhood}>Neighborhood</FieldLabel>
                    <input
                      id={ID.neighborhood}
                      className={INPUT}
                      placeholder="e.g. Hivernage"
                      type="text"
                      {...register("neighborhood")}
                    />
                  </div>
                </div>

                <div>
                  <FieldLabel htmlFor={ID.exactAddress}>Exact Address</FieldLabel>
                  <input
                    id={ID.exactAddress}
                    className={INPUT}
                    placeholder="Street name and number"
                    type="text"
                    {...register("exactAddress")}
                  />
                </div>

                <label htmlFor={ID.hideAddress} className="flex cursor-pointer items-center gap-3">
                  <input
                    id={ID.hideAddress}
                    className="h-5 w-5 rounded bg-surface-container-highest text-primary focus:ring-primary"
                    type="checkbox"
                    {...register("hideAddress")}
                  />
                  <span className="text-sm font-semibold text-primary/80">
                    Hide exact address from public listings
                  </span>
                </label>
              </div>
            </section>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <PinLocationMap
              city={city}
              height={400}
              onLocatedCity={(next) =>
                setValue("city", next, { shouldDirty: true, shouldTouch: true })
              }
            />

            <div className="relative pt-12">
              <div className="absolute right-0 top-0 -z-10 h-32 w-32 rounded-full bg-secondary-container/20 blur-3xl" />
              <div className="rounded-xl bg-primary p-8 text-on-primary">
                <h3 className="font-headline text-xl font-extrabold">Listing Tip</h3>
                <p className="mt-4 text-sm font-semibold leading-relaxed text-on-primary/80">
                  High-end listings with precise locations receive 45% more qualified inquiries.
                  Ensure your pin is exactly over the main entrance.
                </p>
              </div>

              <div className="relative -mt-12 ml-auto w-3/4 overflow-hidden rounded-xl border-4 border-surface-container-lowest shadow-2xl">
                <Image
                  src="/stitch/owner-submit/basic-info/img-3.jpg"
                  alt="Luxury Moroccan Decor"
                  width={900}
                  height={650}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-surface-container-highest pt-8 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={saveDraft}
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-extrabold text-primary transition-colors hover:bg-surface-container-high"
          >
            <span className="inline-flex" aria-hidden>
              <MaterialIcon name="save" />
            </span>
            Save Draft
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 text-sm font-extrabold text-on-primary shadow-xl transition-transform hover:scale-105"
          >
            Next: Property Details
            <span className="inline-flex" aria-hidden>
              <MaterialIcon name="arrow_forward" />
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
