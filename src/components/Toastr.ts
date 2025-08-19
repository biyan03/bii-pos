'use client';

import { toast } from 'react-toastify';

export const Toastr = {
  success: (message: string) => {
    toast.success(message, {
      className: 'bg-green-600 text-white !bg-green-600 !text-white font-medium rounded-lg px-4 py-3 shadow-lg',
      progressClassName: 'bg-white',
    });
  },

  error: (message: string) => {
    toast.error(message, {
      className: 'bg-red-600 text-white !bg-red-600 !text-white font-medium rounded-lg px-4 py-3 shadow-lg',
      progressClassName: 'bg-white',
    });
  },

  info: (message: string) => {
    toast.info(message, {
      className: 'bg-blue-600 text-white !bg-blue-600 !text-white font-medium rounded-lg px-4 py-3 shadow-lg',
      progressClassName: 'bg-white',
    });
  },

  warn: (message: string) => {
    toast.warn(message, {
      className: 'bg-yellow-500 text-black !bg-yellow-500 !text-black font-medium rounded-lg px-4 py-3 shadow-lg',
      progressClassName: 'bg-black',
    });
  },
};
