"use client";

import UserModal from "@/components/user-modal";
import UsersTable from "@/components/users-table";
import { createUser, deleteUser, fetchUsers } from "@/services/user-service";
import User from "@/types/user";

import { Alert, Box, Button, Container, Paper, TableContainer, TablePagination, TextField, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from "react";
import { useDebouncedCallback } from "use-debounce";

export default function Home() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);

  const [open, setOpen] = useState<boolean>(false);
  const [form, setForm] = useState<User>({ id: 0, name: "", email: "", company: { name: "" } });

  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);

    if (term) {
      params.set('name', term);
    } else {
      params.delete('name');
    }

    replace(`${pathname}?${params.toString()}`);
  }, 300)

  const filteredUsers = useMemo(() => {
    const orderedData = query.data?.sort((a, b) => (b.id - a.id))

    return orderedData?.filter((user: { name: string }) => {
      if (!searchParams.get('name')) return true;
      return user.name.toLowerCase().includes(searchParams.get('name')!.toLowerCase());
    }) || [];
  }, [query.data, searchParams]);

  const paginatedUsers = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredUsers.slice(start, start + rowsPerPage);
  }, [filteredUsers, page, rowsPerPage]);

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: (newUser) => {
      newUser.id = query.data?.length ? query.data.length + 1 : 1;
      queryClient.setQueryData(["users"], (old: User[] = []) => [newUser, ...old]);
      setOpen(false);
      setForm({ id: 0, name: "", email: "", company: { name: "" } });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: (deletedId) => {
      queryClient.setQueryData<User[]>(["users"], (old = []) =>
        old.filter((user) => user.id !== deletedId)
      );
    },
  });

  return (
    <Container maxWidth="lg" className="mt-10">
      <Box className="flex items-center justify-between mb-5">
        <Typography variant="h1" component="h1" className="text-3xl font-bold">
          Users
        </Typography>

        <Button onClick={() => setOpen(true)}>Add New User</Button>
        <UserModal
          open={open}
          form={form}
          isSaving={createMutation.isPending}
          onClose={() => setOpen(false)}
          onChange={setForm}
          onSubmit={() => createMutation.mutate(form)}
        />

      </Box>

      <TextField
        label="Search by name"
        variant="outlined"
        fullWidth
        margin="normal"
        defaultValue={searchParams.get('name')?.toString()}
        onChange={(e) => {
          handleSearch(e.target.value);
          setPage(0);
        }}
      />

      {
        createMutation.isSuccess && (
          <Alert severity="success">User created successfully</Alert>
        )
      }

      {
        deleteMutation.isSuccess && (
          <Alert severity="success">User deleted successfully</Alert>
        )
      }

      {
        query.isError && (
          <Alert severity="error">Failed to load users. Please try again.</Alert>
        )
      }

      <TableContainer component={Paper} className="mt-5">
        <UsersTable users={paginatedUsers} isLoading={query.isLoading} onDelete={(id) => deleteMutation.mutate(id)} />

        <TablePagination
          component="div"
          count={filteredUsers.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </TableContainer>
    </Container>
  );
}
