"use client";
import { useRef, useState } from "react";
import { FormField, FormActions } from "@rikuj/ui/form-layout";
import { SelectionChip } from "@rikuj/ui/chips";
import { Input } from "@rikuj/ui/input";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { directoryStore } from "../directories/local-repository";
import { operatingDate } from "../patients/local-repository";
import { offeringPresentation } from "./offering-presentation";
import { setupStore } from "./local-repository";
import { calendarRepository } from "./calendar-repository";
import { inLocalScope } from "../local/action-context";
export function SessionFields({
  onSaved,
  onDirty,
}: {
  onSaved: () => void;
  onDirty: (dirty: boolean) => void;
}) {
  const context = useLocalActionContext();
  const directory = directoryStore.useValue();
  const setup = setupStore.useValue();
  const [offerId, setOffer] = useState("");
  const [values, setValues] = useState({
    startsOn: operatingDate,
    startsAt: "09:00",
    endsOn: operatingDate,
    endsAt: "17:00",
    bookingCapacity: "",
  });
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [commandId] = useState(() => crypto.randomUUID());
  const busy = useRef(false);
  const change = () => {
    setDirty(true);
    onDirty(true);
  };
  const options = setup.offers
    .filter((offer) => inLocalScope(offer, context) && offer.active)
    .map((offer) => ({
      value: offer.publicId,
      label: offeringPresentation(offer, context, directory.entries).name,
    }));
  return (
    <form
      className="grid gap-5 overflow-y-auto p-5"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (busy.current) return;
        const form = Object.fromEntries(
          new FormData(event.currentTarget).entries(),
        ) as Record<string, string>;
        try {
          busy.current = true;
          calendarRepository.create(
            {
              offerId,
              startsOn: form.startsOn!,
              startsAt: form.startsAt!,
              endsOn: form.endsOn!,
              endsAt: form.endsAt!,
              bookingCapacity: form.bookingCapacity?.trim()
                ? Number(form.bookingCapacity)
                : undefined,
            },
            context,
            commandId,
          );
          setDirty(false);
          clearDirty();
          onDirty(false);
          onSaved();
        } catch (e) {
          setError(e instanceof Error ? e.message : "Unable To Save Session");
        } finally {
          busy.current = false;
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <SelectionChip
        label="Service Offering"
        value={offerId}
        options={options}
        onValueChange={(id) => {
          setOffer(id);
          change();
        }}
      />
      {(
        [
          ["startsOn", "Start Date", "date"],
          ["startsAt", "Start Time", "time"],
          ["endsOn", "End Date", "date"],
          ["endsAt", "End Time", "time"],
          ["bookingCapacity", "Booking Capacity", "number"],
        ] as const
      ).map(([key, label, type]) => (
        <FormField key={key} name={key} label={label}>
          {(props) => (
            <Input
              {...props}
              type={type}
              value={values[key]}
              onInput={(event) => {
                setValues({ ...values, [key]: event.currentTarget.value });
                change();
              }}
            />
          )}
        </FormField>
      ))}
      <FormActions>
        <Button type="submit">Save Session</Button>
      </FormActions>
    </form>
  );
}
