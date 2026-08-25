import { UsersContainer } from "modules/users/users";
import { Suspense } from "react";

export default function UsuariosPage() {
  return (
    <Suspense>
      <UsersContainer />
    </Suspense>
  );
}
