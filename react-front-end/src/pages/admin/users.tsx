import { getUsersApi } from "../../api/users.api";

const Users = () => {
    const users = getUsersApi();
    console.log('users data', users);
  return <h1>Users Page</h1>;
};

export default Users;
