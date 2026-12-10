
import React, { useState } from "react";
import { Camera, User, Mail, Pencil, LoaderCircleIcon } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const ProfilePage = () => {
  const { authUser, UpdateProfile, isUpdating } = useAuthStore();
  const [selectImage, setselectImage] = useState(null)
  
  const handleImageUpload = (e) => {
    let file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.readAsDataURL(file)

    reader.onload = async () => {
      const base64Image = reader.result
      setselectImage(base64Image)
      await UpdateProfile({ profilePic: base64Image })
    }

  }
  return (
    <>
      {isUpdating ? 
      (<div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <LoaderCircleIcon className="animate-spin size-10" />
      </div>) :
        (<div className="min-h-[calc(100vh-64px)] overflow-y-auto bg-base-200 px-4 py-6 sm:py-8">

          <div className="mx-auto max-w-lg space-y-5">

            {/* Profile Card */}
            <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-lg sm:p-6">

              {/* Heading */}
              <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold text-primary">Profile</h2>
                <p className="mt-1 text-base-content/60">
                  Your profile information
                </p>
              </div>

              {/* Profile Image */}
              <div className="flex flex-col items-center mb-8">

                <div className="relative">
                  {selectImage || authUser?.profilePic ? (
                    <img
                      src={selectImage || authUser?.profilePic}
                      alt="Profile"
                      className="w-32 h-32 rounded-full object-cover border-4 border-primary"
                    />
                  ) : (
                    <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-primary bg-primary/15 text-4xl font-bold text-primary">
                      {authUser?.fullName?.[0]?.toUpperCase() || "U"}
                    </div>
                  )}

                  <label
                    htmlFor="avtar-upload"
                    className="absolute bottom-0 right-0 bg-primary p-2 rounded-full cursor-pointer"
                  >
                    <Camera size={18} className="text-white" />
                  </label>

                  <input
                    type="file"
                    id="avtar-upload"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </div>

                <p className="text-sm text-base-content/60 mt-3">
                  Click the camera icon to update your photo
                </p>
              </div>

              {/* User Details */}
              <div className="space-y-5">

                {/* Full Name */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="flex items-center gap-2 text-sm">
                      <User size={16} />
                      Full Name
                    </label>
                    <Pencil size={16} />
                  </div>

                  <input
                    type="text"
                    value={authUser?.fullName || ""}
                    readOnly
                    className="input input-bordered w-full"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="flex items-center gap-2 text-sm mb-2">
                    <Mail size={16} />
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={authUser?.email || ""}
                    readOnly
                    className="input input-bordered w-full"
                  />
                </div>

              </div>
            </div>

            {/* Account Information */}
            <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-lg sm:p-6">

              <h3 className="font-semibold text-lg mb-5">
                Account Information
              </h3>

              <div className="flex justify-between mb-5">
                <span className="text-base-content/60">
                  Member Since
                </span>
                <span>
                  {authUser?.createdAt
                    ? new Date(authUser.createdAt).toLocaleDateString("en-IN")
                    : "Not available"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-base-content/60">
                  Account Status
                </span>
                <span className="text-success font-medium">
                  Active
                </span>
              </div>

            </div>

          </div>
        </div>)}
    </>

  );
};

export default ProfilePage;
