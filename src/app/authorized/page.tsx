import { AuthorizedBox } from "modules/authorized/AuthorizedBox";
import { Suspense } from "react";

export default function AuthorizedPage() {
  return (
    <Suspense>
      <AuthorizedBox />
    </Suspense>
  );
}
