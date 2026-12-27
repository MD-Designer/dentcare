import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth";
import {
  loginSchema,
  type LoginFormData,
} from "@/features/auth/schemas/loginSchema";

const inputClass =
  "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";
const errorClass = "mt-1.5 text-sm text-red-500";

const LoginPage = () => {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();

  // مقصد قبلی؛ اگر نبود، صفحه‌ی اصلی
  const from = (location.state as { from?: string } | null)?.from ?? "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
    login(data.email);
    toast.success("Welcome back");
    navigate(from, { replace: true });
  };

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
        <h1 className="text-2xl font-bold text-slate-900">Log in</h1>
        <p className="mt-1 mb-6 text-sm text-slate-500">
          Enter any email and a password with at least 6 characters.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              className={inputClass}
            />
            {errors.email && <p className={errorClass}>{errors.email.message}</p>}
          </div>

          <div>
            <input
              {...register("password")}
              type="password"
              placeholder="Password"
              className={inputClass}
            />
            {errors.password && (
              <p className={errorClass}>{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-slate-900 py-3 font-medium text-white transition hover:bg-emerald-600"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;