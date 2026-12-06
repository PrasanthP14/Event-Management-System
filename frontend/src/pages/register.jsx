
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link } from "react-router-dom";
import z from "zod";
import API from "../assets/components/api";

const Registerschema = z.object({
    name: z.string().min(3, "Name must contain 3 letters"),
    email: z.string().email("Enter a valid email"),
    mobile: z.string().regex(/^[0-9]{10}$/, "Enter a valid 10 digit mobile number"),
    password: z.string().min(8, "Password must contain 8 characters"),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});

function Register() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(Registerschema)
    });

    const onSubmit1 = async (data) => {

        console.log("Register Data:", data);

        try {
            const { confirmPassword, ...registerData } = data;

            const response = await API.post(
                "/api/users/register",
                registerData
            );

            console.log("Backend Response:", response.data);

            if (response.data.success === true) {
                alert("Register Success");
                navigate("/login");
            } else {
                alert(response.data.message || "Registration failed");
            }

        } catch (error) {
            console.log("Registration Error:", error.response?.data || error);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-5">

            <div className="w-full max-w-xl bg-white p-12 rounded-2xl shadow-lg">

                <h1 className="text-4xl font-bold text-center mb-8">
                    Register Page
                </h1>

                <form onSubmit={handleSubmit(onSubmit1)}>

                    <input
                        type="text"
                        placeholder="Enter name"
                        {...register("name")}
                        className="w-full border border-black rounded-lg px-4 py-4 text-xl mb-1 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-red-500 text-sm mb-3">
                        {errors.name?.message}
                    </p>

                    <input
                        type="email"
                        placeholder="Enter email"
                        {...register("email")}
                        className="w-full border border-black rounded-lg px-4 py-4 text-xl mb-1 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-red-500 text-sm mb-3">
                        {errors.email?.message}
                    </p>

                    <input
                        type="tel"
                        placeholder="Enter mobile number"
                        {...register("mobile")}
                        className="w-full border border-black rounded-lg px-4 py-4 text-xl mb-1 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-red-500 text-sm mb-3">
                        {errors.mobile?.message}
                    </p>

                    <input
                        type="password"
                        placeholder="Enter password"
                        {...register("password")}
                        className="w-full border border-black rounded-lg px-4 py-4 text-xl mb-1 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-red-500 text-sm mb-3">
                        {errors.password?.message}
                    </p>

                    <input
                        type="password"
                        placeholder="Confirm password"
                        {...register("confirmPassword")}
                        className="w-full border border-black rounded-lg px-4 py-4 text-xl mb-1 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-red-500 text-sm mb-3">
                        {errors.confirmPassword?.message}
                    </p>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xl py-4 rounded-lg mt-3"
                    >
                        Register
                    </button>

                </form>

                <p className="text-center text-lg mt-7">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-blue-600 hover:underline"
                    >
                        Login
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Register;
