import { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/DashboardLayout'
import './Users.css'

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API}/api/user/get-all`, {
          headers: {
            Authorization: sessionStorage.getItem('token')
          }
        })

        if (!Array.isArray(res.data.data)) {
          throw new Error('The server returned an invalid users list.')
        }

        setUsers(res.data.data)
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
          requestError.message ||
          'Unable to load users.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  return (
    <DashboardLayout>
      <div className="users-page">
        <div className="users-page-heading">
          <div>
            <h2>Users</h2>
            <p>View the accounts registered in your store.</p>
          </div>
          {!loading && !error && (
            <span className="users-count">{users.length} users</span>
          )}
        </div>

        <div className="users-table-container">
          {loading ? (
            <p className="users-message" role="status">Loading users...</p>
          ) : error ? (
            <p className="users-message users-error" role="alert">{error}</p>
          ) : users.length === 0 ? (
            <p className="users-message">No users found.</p>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Gender</th>
                  <th>Date of birth</th>
                  <th>Address</th>
                  <th>Pin code</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name || '—'}</td>
                    <td>{user.email || '—'}</td>
                    <td>{user.phone || '—'}</td>
                    <td>{user.gender || '—'}</td>
                    <td>{user.DOB || '—'}</td>
                    <td>{user.address || '—'}</td>
                    <td>{user.PinCode || '—'}</td>
                    <td>
                      <span className={`user-role user-role-${user.role || 'user'}`}>
                        {user.role || 'user'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Users
