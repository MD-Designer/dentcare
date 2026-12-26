import { AppointmentList } from "@/features/appointments";

const AppointmentsPage = () => {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 text-2xl font-bold">My Appointments</h1>
      <AppointmentList />
    </div>
  );
};

export default AppointmentsPage;