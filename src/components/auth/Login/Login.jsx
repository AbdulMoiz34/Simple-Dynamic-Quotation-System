import { useForm, Controller } from "react-hook-form";
import { Input, Button, message } from "antd";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import quoteImg1 from "../../../assets/quoteImg1.png";
import quoteImg2 from "../../../assets/quoteImg2.png";
import ReactCompareImage from "react-compare-image";
import { Link } from "react-router-dom";
import { login } from "../../../api/authApi.js";
import { useDispatch } from "react-redux";
import { setUser } from "../../../store/authReducer/index.js";

const Login = () => {

    const dispatch = useDispatch();
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            const res = await login(data);
            message.success(res.data?.message);
            dispatch(setUser(res.data?.user));
        } catch (err) {
            const res = err.response ? err.response.data.message : err.response;
            message.error(res);
        }
        console.log("Login Datas:", data);
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Left Side (Form) */}
            <div className="w-full md:w-1/2 min-h-screen flex flex-col justify-center items-center px-6 lg:px-16 bg-white">
                <div className="w-full max-w-md">
                    {/* Heading */}
                    <h1 className="text-4xl font-bold mb-2 text-center">Log in</h1>
                    <p className="text-center text-gray-600 mb-8">
                        Enter your email and password to log in.
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Email */}
                        <div>
                            <label className="block mb-1 font-medium">Email Address</label>
                            <Controller
                                name="email"
                                control={control}
                                defaultValue=""
                                rules={{
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Enter a valid email address",
                                    },
                                }}
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        placeholder="Enter email"
                                        className="h-11"
                                        status={errors.email ? "error" : ""}
                                    />
                                )}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block mb-1 font-medium">Password</label>
                            <Controller
                                name="password"
                                control={control}
                                defaultValue=""
                                rules={{
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Password must be at least 6 characters",
                                    },
                                }}
                                render={({ field }) => (
                                    <Input.Password
                                        {...field}
                                        placeholder="Enter password"
                                        iconRender={(visible) =>
                                            visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                                        }
                                        className="h-11"
                                        status={errors.password ? "error" : ""}
                                    />
                                )}
                            />
                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Forgot Password */}
                        <div className="text-right -mt-2">
                            <a href="#" className="text-blue-600 text-sm hover:underline">
                                Forgot password?
                            </a>
                        </div>

                        {/* Buttons */}
                        <div className="space-y-3 pt-2">
                            {/* Login Button */}
                            <Button
                                loading={isSubmitting}
                                type="primary"
                                htmlType="submit"
                                className="disabled:cursor-not-allowed w-full h-11! font-medium bg-blue-600 hover:bg-blue-700"
                            >
                                Log In
                            </Button>

                            {/* Admin Login */}
                            <Link to="/signup">
                                <Button
                                    className="w-full h-11! border-blue-600 text-blue-600 hover:bg-blue-50 font-medium"
                                >
                                    Sign up
                                </Button>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>

            {/* Right Side */}
            <div className="hidden md:flex w-full md:w-1/2 bg-[#007bff] text-white flex-col justify-center items-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,#ffffff33,transparent_70%)]"></div>
                <div className="relative z-10 flex flex-col justify-center items-center text-center px-6 gap-4">
                    <div className="w-[300px] md:w-[380px] h-[440px] overflow-hidden relative rounded-lg mx-auto">
                        <ReactCompareImage
                            leftImage={quoteImg1}
                            rightImage={quoteImg2}
                            sliderLineColor="#444"
                            sliderLineWidth={2}
                            handleSize={35}

                            leftImageCss={{
                                height: "100%",
                                width: "100%",
                                objectFit: "contain",
                            }}
                            rightImageCss={{
                                height: "100%",
                                width: "100%",
                                objectFit: "contain",
                            }}

                            aspectRatio="wider"
                        />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Your Vision, Our Expertise</h2>
                        <p className="max-w-lg text-sm opacity-90">
                            Experience seamless collaboration where your goals meet our
                            professional expertise. Together, we create exceptional results.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;