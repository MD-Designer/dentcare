import { BookingForm, ServiceList } from "@/features/appointments";

const HomePage = () => {
  return (
    <div className=" py-4 max-w-7xl mx-auto">
      <ServiceList />

      <BookingForm />
    </div>
  );
};

export default HomePage;
