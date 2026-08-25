"use client";

import { useAuthorized } from "./useAuthorized";

export const AuthorizedBox = () => {

  useAuthorized();

  return (
    <div className="bg-white h-screen w-full"></div>
  )
}
