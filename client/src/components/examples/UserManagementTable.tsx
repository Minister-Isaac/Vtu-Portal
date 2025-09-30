import UserManagementTable from '../UserManagementTable';
import { mockUsers } from '@/lib/mock-data';

export default function UserManagementTableExample() {
  return (
    <div className="p-6 bg-background">
      <UserManagementTable
        users={mockUsers}
        onAddUser={() => console.log('Add user')}
        onViewUser={(id) => console.log('View user:', id)}
        onEditUser={(id) => console.log('Edit user:', id)}
        onSuspendUser={(id) => console.log('Suspend user:', id)}
        onDeleteUser={(id) => console.log('Delete user:', id)}
      />
    </div>
  );
}
