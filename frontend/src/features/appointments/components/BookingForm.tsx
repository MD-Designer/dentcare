import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { doctors } from "@/features/doctors";
import { bookingSchema, type BookingFormData } from "../schemas/bookingSchema";
import { useAppointmentStore } from "../store/appointmentStore";
import { getAvailableSlots } from "../utils/availability";
import { toast } from "sonner";

const inputClass = "w-full rounded-xl border border-slate-200 px-4 py-3";
const errorClass = "mt-1 text-sm text-red-500";

interface BookingFormProps {
  defaultDoctorId?: string;
}

export const BookingForm = ({ defaultDoctorId }: BookingFormProps) => {
  const appointments = useAppointmentStore((state) => state.appointments);
  const addAppointment = useAppointmentStore((state) => state.addAppointment);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { doctorId: defaultDoctorId ?? "" },
  });

  const doctorId = useWatch({ control, name: "doctorId" });
  const date = useWatch({ control, name: "date" });
  const selectedTime = useWatch({ control, name: "time" });

  const availableSlots =
    doctorId && date ? getAvailableSlots(appointments, doctorId, date) : [];

  const clearTime = () => setValue("time", "");

  const onSubmit = (data: BookingFormData) => {
    addAppointment(data);
    reset();
    toast.success("Your appointment has been booked");
  };

  const onInvalid = () => {
    toast.error("Please fix the errors in the form");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-4">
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

      <div>
        <input
          {...register("phone")}
          type="tel"
          placeholder="Phone number"
          className={inputClass}
        />
        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>

      <div>
        <select
          {...register("doctorId", { onChange: clearTime })}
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

      <div>
        <input
          {...register("date", { onChange: clearTime })}
          type="date"
          className={inputClass}
        />
        {errors.date && <p className={errorClass}>{errors.date.message}</p>}
      </div>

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
                onClick={() => setValue("time", slot, { shouldValidate: true })}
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

      <button
        type="submit"
        className="rounded-full bg-slate-900 px-6 py-3 text-white"
      >
        Book Appointment
      </button>
    </form>
  );
};
