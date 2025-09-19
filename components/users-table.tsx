import User from "@/types/user";
import { Button, Skeleton, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

interface Props {
    users: User[];
    isLoading: boolean;
    onDelete: (id: number) => void;
}

export default function UsersTable({ users, isLoading, onDelete }: Props) {
    return (
        <Table sx={{ minWidth: 650 }} aria-label="users table">
            <TableHead>
                <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Company</TableCell>
                    <TableCell>Action</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {isLoading && (
                    <TableRow>
                        {
                            Array.from({ length: 4 }).map((_, index) => (
                                <TableCell key={index}>
                                    <Skeleton variant="text" className="w-full h-10" />
                                </TableCell>
                            ))
                        }
                    </TableRow>
                )}
                {users?.map((user: User) => (
                    <TableRow
                        key={user.id}
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                    >
                        <TableCell component="th" scope="row">
                            {user.id}
                        </TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.company.name}</TableCell>
                        <TableCell>
                            <Button
                                color="error"
                                variant="outlined"
                                onClick={() => onDelete(user.id)}
                            >
                                Delete
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}