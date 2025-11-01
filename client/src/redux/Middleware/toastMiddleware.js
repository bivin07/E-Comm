import { isRejected, isFulfilled } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

export const toastMiddleware = () => (next) => (action) => {
  const result = next(action);

  // ✅ Success messages
  if (isFulfilled(action)) {
    const slice = action.type.split("/")[0];
    const act = action.type.split("/")[1];
    const customMsg =
      action.meta?.toastSuccess ||
      `${slice} ${act} successful`.replace(/_/g, " ");
    toast.success(customMsg);
  }

  // ❌ Error messages
  if (isRejected(action)) {
    const backendMsg =
      action.payload?.message || // from rejectWithValue({ message: ... })
      action.payload || // direct string message
      action.error?.message || // fallback
      action.meta?.toastError ||
      "Something went wrong!";

    toast.error(backendMsg);
    console.error("❌ Redux Error:", backendMsg, "\nAction:", action);
  }

  return result;
};

