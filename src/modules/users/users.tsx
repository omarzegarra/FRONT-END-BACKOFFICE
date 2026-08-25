"use client";

import { Box, Skeleton } from "@mui/material";
import { UsersFilter } from "./components/UsersFilter/UserFilter";
import { UsersTable } from "./components/UserTable/UserTable";
import { useUsers } from "./hook/useUsers";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

export const UsersContainer = () => {
  const {
    users,
    totalPages,
    handleFilters,
    isPending,
    totalElement,
    setUrlParams,
    page,
    size
  } = useUsers();

  return (
    <Box>
      <UsersFilter handleFilters={handleFilters} />
      {isPending ? (
        <Skeleton variant="rectangular" width="100%" height={500} />
      ) : (
        <UsersTable users={users} />
      )}
      <div className="mt-[25px] mb-3 flex justify-between">
        {isPending ? (
          <Skeleton variant="rectangular" width={200} height={48} />
        ) : (
          <TotalElementSelect totalElement={totalElement} setUrlParams={setUrlParams} size={size} />
        )}
        {isPending ? (
          <Skeleton variant="rectangular" width={200} height={48} />
        ) : (
          <PaginationTable
            totalPages={totalPages}
            setUrlParams={setUrlParams}
            pageParams={page}
          />
        )}
      </div>
    </Box>
  );
};
