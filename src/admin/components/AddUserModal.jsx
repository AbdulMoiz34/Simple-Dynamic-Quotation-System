import React, { useState } from "react";
import { Modal, Input, Button, message } from "antd";
import { IoClose } from "react-icons/io5";
import { useForm, Controller } from "react-hook-form";
import { registerUser } from "../../api/authApi";
import { useSelector } from "react-redux";

export default function AddUserModal() {
  const [open, setOpen] = useState(false);
  const { user } = useSelector(state => state.auth);
  console.log(user)

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const res = await registerUser({ ...data, adminId: user._id, role: "user" });
      message.success(res.data?.message);
      reset();
      setOpen(false);
    } catch (err) {
      const res = err.response ? err.response.data.message : err.message;
      message.error(res);
    }
  };

  return (
    <div>
      {/* OPEN MODAL BUTTON */}
      <Button
        className="bg-black! text-white! px-4! h-10 border-none"
        onClick={() => setOpen(true)}
      >
        + Add User
      </Button>

      {/* MODAL */}
      <Modal
        open={open}
        footer={null}
        onCancel={() => setOpen(false)}
        centered
        closeIcon={false}
        width={440}
        className="addUserModal rounded-3xl! overflow-hidden"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Configure Field:&nbsp;
            <span className="font-medium">Add User</span>
          </h2>

          <button
            onClick={() => setOpen(false)}
            className="p-1 text-gray-500 hover:text-gray-700 transition"
          >
            <IoClose size={24} />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Two Columns */}
          <div className="grid grid-cols-2 gap-6">
            {/* Username */}
            <div>
              <label className="block text-sm mb-1 text-gray-600">
                user name
              </label>

              <Controller
                name="username"
                control={control}
                rules={{ required: "Username is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter username"
                    className="h-10 bg-gray-50 rounded-xl!"
                  />
                )}
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm mb-1 text-gray-600">email</label>

              <Controller
                name="email"
                control={control}
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter valid email",
                  },
                }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter email"
                    className="h-10 bg-gray-50 rounded-xl!"
                  />
                )}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          {/* Password */}
          <div className="mt-6">
            <label className="block text-sm mb-1 text-gray-600">Password</label>

            <Controller
              name="password"
              control={control}
              rules={{
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              }}
              render={({ field }) => (
                <Input.Password
                  {...field}
                  placeholder="Enter password"
                  className="h-10 bg-gray-50 rounded-xl!"
                />
              )}
            />

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Add Button */}
          <div className="flex justify-end mt-8">
            <Button
              type="primary"
              htmlType="submit"
              loading={isSubmitting}
              className="bg-black! hover:bg-gray-800! text-white px-8 h-10 rounded-md"
            >
              Add
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}