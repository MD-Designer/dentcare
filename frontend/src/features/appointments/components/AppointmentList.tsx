import { doctors } from "@/features/doctors";
import { useAppointmentStore } from "../store/appointmentStore";

export const AppointmentList = () => {
  const appointments = useAppointmentStore((state) => state.appointments);
  const cancelAppointment = useAppointmentStore(
    (state) => state.cancelAppointment,
  );

  if (appointments.length === 0) {
    return <p>You have no appointmnets yet</p>;
  }

  return (
    <ul className="space-y-4">
      {appointments.map((appointment) => {
        const doctor = doctors.find((d) => d.id === appointment.doctorId);
        const isBooked = appointment.status === "booked";

        return (
          <li
            key={appointment.id}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div>
              <p className="font-semibold text-slate-900">{doctor?.name}</p>
              <p className="text-sm text-slate-500">
                {appointment.date} at {appointment.time}
              </p>
              <p className="text-sm text-slate-500">
                {appointment.patientName}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  isBooked
                    ? "bg-teal-50 text-teal-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {appointment.status}
              </span>

              {isBooked && (
                <button
                  type="button"
                  onClick={() => cancelAppointment(appointment.id)}
                  className="rounded-full border border-red-200 px-4 py-1.5 text-sm text-red-500 transition-colors hover:bg-red-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
};
