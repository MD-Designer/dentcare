import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { doctors } from "@/features/doctors";
import { bookingSchema, type BookingFormData } from "../schemas/bookingSchema";
import { useAppointmentStore } from "../store/appointmentStore";
import { getAvailableSlots } from "../utils/availability";
import { toast } from "sonner";

const inputClass = "w-full rounded-xl border border-slate-200 px-4 py-3";

const errorClass = "mt-1 text-sm text-red-500";

export const BookingForm = () => {
  // Zustand
  const appointments = useAppointmentStore((state) => state.appointments);

  const addAppointment = useAppointmentStore((state) => state.addAppointment);

  // React Hook Form
  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),

    defaultValues: {
      patientName: "",
      phone: "",
      doctorId: "",
      date: "",
      time: "",
    },
  });

  // Subscribe to individual form fields
  const doctorId = useWatch({
    control,
    name: "doctorId",
  });

  const date = useWatch({
    control,
    name: "date",
  });

  const selectedTime = useWatch({
    control,
    name: "time",
  });

  // Available appointment slots
  const availableSlots = useMemo(() => {
    if (!doctorId || !date) return [];

    return getAvailableSlots(appointments, doctorId, date);
  }, [appointments, doctorId, date]);

  // Clear selected time when doctor or date changes
  const clearTime = () => {
    setValue("time", "", {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  // Form submission
  const onSubmit = (data: BookingFormData) => {
    addAppointment(data);

    reset();

    toast.success("Your appointment has been booked");
  };

  // Invalid form submission
  const onInvalid = () => {
    toast.error("Please fix the errors in the form");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-4">
      {/* Patient Name */}
      <div>
        <input
          {...register("patientName")}
          placeholder="Full name"
          className={inputClass}
        />

        {errors.patientName && (
          <p className={errorClass}>{errors.patientName.message}</p>
        )}
      </div>

      {/* Phone Number */}
      <div>
        <input
          {...register("phone")}
          type="tel"
          placeholder="Phone number"
          className={inputClass}
        />

        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>

      {/* Doctor Selection */}
      <div>
        <select
          {...register("doctorId", {
            onChange: clearTime,
          })}
          className={inputClass}
        >
          <option value="">Select a doctor</option>

          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id}>
              {doctor.name}
            </option>
          ))}
        </select>

        {errors.doctorId && (
          <p className={errorClass}>{errors.doctorId.message}</p>
        )}
      </div>

      {/* Appointment Date */}
      <div>
        <input
          {...register("date", {
            onChange: clearTime,
          })}
          type="date"
          className={inputClass}
        />

        {errors.date && <p className={errorClass}>{errors.date.message}</p>}
      </div>

      {/* Available Time Slots */}
      <div>
        <input type="hidden" {...register("time")} />

        {!doctorId || !date ? (
          <p className="text-sm text-slate-400">
            Select a doctor and a date to see available times
          </p>
        ) : availableSlots.length === 0 ? (
          <p className="text-sm text-slate-400">No available times</p>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {availableSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() =>
                  setValue("time", slot, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                className={`rounded-xl border py-2 text-sm transition-colors ${
                  selectedTime === slot
                    ? "border-sky-600 bg-sky-600 text-white"
                    : "border-slate-200 hover:border-sky-500 hover:bg-sky-50"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        )}

        {errors.time && <p className={errorClass}>{errors.time.message}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-full bg-slate-900 px-6 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Booking..." : "Book Appointment"}
      </button>
    </form>
  );
};
