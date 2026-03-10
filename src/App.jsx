import { useEffect, useState } from 'react'
import { getUsers } from './supabase/usersService';
import { Button, Spin } from 'antd';
import UserTable from './components/userTable';
import AddNewUser from './components/AddNewUser/AddNewUser';

const App = () => {
  const [users, setUsers] = useState([]);
  const [isShown, setIsShow] = useState(false);

    useEffect(() => {
      const fetchUsers = async () => {
        const { data, error } = await getUsers();
        console.log(data);
        setUsers(data);
      }
      fetchUsers();
    }, [])

    if (users.length === 0) {
      return <Spin size="large" />
    }

   

  return (
    <div>
      <Button onClick={() => setIsShow((state) => !state)}>Create new user</Button>
      {isShown && <AddNewUser />}
      <UserTable data={users} />
    </div>
  )
}

export default App