import { useState, useEffect } from 'react'
import AdminLayout from '../../components/admin/AdminLayout'
import { supabase } from '../../utils/supabase'
import './MessagesViewer.css'

const MessagesViewer = () => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, unread, read

  useEffect(() => {
    loadMessages()
  }, [])

  const loadMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setMessages(data || [])
    } catch (error) {
      console.error('Error loading messages:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleRead = async (message) => {
    try {
      const { error } = await supabase
        .from('messages')
        .update({ read: !message.read })
        .eq('id', message.id)

      if (error) throw error
      loadMessages()
    } catch (error) {
      console.error('Error updating message:', error)
      alert('Failed to update message')
    }
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete message from ${name}?`)) return

    try {
      const { error } = await supabase
        .from('messages')
        .delete()
        .eq('id', id)

      if (error) throw error
      loadMessages()
      alert('Message deleted successfully!')
    } catch (error) {
      console.error('Error deleting message:', error)
      alert('Failed to delete message')
    }
  }

  const filteredMessages = messages.filter(msg => {
    if (filter === 'unread') return !msg.read
    if (filter === 'read') return msg.read
    return true
  })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <AdminLayout>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Messages</h1>
          <p className="admin-description">Contact form submissions</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="messages-filters">
        <button 
          className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('all')}
        >
          All ({messages.length})
        </button>
        <button 
          className={filter === 'unread' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('unread')}
        >
          Unread ({messages.filter(m => !m.read).length})
        </button>
        <button 
          className={filter === 'read' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('read')}
        >
          Read ({messages.filter(m => m.read).length})
        </button>
      </div>

      {loading ? (
        <div className="messages-loading">Loading messages...</div>
      ) : filteredMessages.length === 0 ? (
        <div className="messages-empty">
          <div className="empty-icon">💬</div>
          <h3>{filter === 'all' ? 'No messages yet' : `No ${filter} messages`}</h3>
          <p>Messages from your contact form will appear here</p>
        </div>
      ) : (
        <div className="messages-list">
          {filteredMessages.map((message) => (
            <div key={message.id} className={`message-item ${message.read ? 'read' : 'unread'}`}>
              <div className="message-header">
                <div className="message-meta">
                  <span className={`read-badge ${message.read ? 'read' : 'unread'}`}>
                    {message.read ? '✓ Read' : '● Unread'}
                  </span>
                  <span className="message-date">{formatDate(message.created_at)}</span>
                </div>
                <div className="message-actions">
                  <button 
                    onClick={() => toggleRead(message)}
                    className="action-btn action-toggle"
                  >
                    {message.read ? '📭 Mark Unread' : '✓ Mark Read'}
                  </button>
                  <button 
                    onClick={() => handleDelete(message.id, message.name)}
                    className="action-btn action-delete"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
              
              <div className="message-content">
                <div className="message-from">
                  <strong>{message.name}</strong>
                  <a href={`mailto:${message.email}`} className="message-email">
                    {message.email}
                  </a>
                </div>
                <div className="message-text">
                  {message.message}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}

export default MessagesViewer