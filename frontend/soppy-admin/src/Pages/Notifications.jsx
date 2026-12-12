import { useEffect, useState } from 'react'
import axios from 'axios'
import { Bell, Send } from 'lucide-react'
import DashboardLayout from '../Components/DashboardLayout'
import './Notifications.css'

const apiUrl = import.meta.env.VITE_API || 'http://localhost:4000'

const Notifications = () => {
  const [users, setUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState('')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [loadingUsers, setLoadingUsers] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      window.location.href = '/login'
      return
    }

    const fetchUsers = async () => {
      try {
        const response = await axios.get(`${apiUrl}/api/user/get-all`, {
          headers: { Authorization: localStorage.getItem('token') },
        })
        const userList = response.data.data
        if (!Array.isArray(userList)) throw new Error('The server returned an invalid users list.')
        setUsers(userList)
      } catch (requestError) {
        setError(requestError.response?.data?.message || requestError.message || 'Unable to load users.')
      } finally {
        setLoadingUsers(false)
      }
    }

    fetchUsers()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSending(true)

    try {
      const response = await axios.post(`${apiUrl}/api/message/notification`, {
        userId: selectedUser,
        title: title.trim(),
        body: body.trim(),
      }, {
        headers: { Authorization: localStorage.getItem('token') },
      })

      if (response.data.success === false) {
        throw new Error(response.data.message || 'Could not send notification.')
      }

      setSuccess(response.data.message || 'Notification sent successfully.')
      setSelectedUser('')
      setTitle('')
      setBody('')
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'Could not send notification.')
    } finally {
      setSending(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="notifications-page">
        <header className="notifications-header">
          <span className="notifications-kicker">Customer communication</span>
          <h1>Notifications</h1>
          <p>Send a message directly to a customer account.</p>
        </header>

        <section className="notification-card">
          <div className="notification-card-heading">
            <div className="notification-icon"><Bell size={21} /></div>
            <div>
              <h2>Compose notification</h2>
              <p>Choose a user, then write the notification title and message.</p>
            </div>
          </div>

          <form className="notification-form" onSubmit={handleSubmit}>
            <label>
              User
              <select
                value={selectedUser}
                onChange={(event) => setSelectedUser(event.target.value)}
                required
                disabled={loadingUsers || users.length === 0}
              >
                <option value="" disabled>
                  {loadingUsers ? 'Loading users...' : users.length ? 'Select a user' : 'No users available'}
                </option>
                {users.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name || 'Unnamed user'}
                  </option>
                ))}
              </select>
              <small>The selected user’s account ID is included with the notification.</small>
            </label>

            <label>
              Title
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={120}
                required
                placeholder="Enter a notification title"
              />
            </label>

            <label>
              Description
              <textarea
                value={body}
                onChange={(event) => setBody(event.target.value)}
                rows={6}
                maxLength={2000}
                required
                placeholder="Write the notification message"
              />
            </label>

            {error && <p className="notification-feedback notification-error" role="alert">{error}</p>}
            {success && <p className="notification-feedback notification-success" role="status">{success}</p>}

            <button className="notification-send-button" type="submit" disabled={sending || loadingUsers || users.length === 0}>
              <Send size={17} /> {sending ? 'Sending...' : 'Send notification'}
            </button>
          </form>
        </section>
      </div>
    </DashboardLayout>
  )
}

export default Notifications
