
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from './lib/supabase'
import './Library.css'

function Library() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('discover')
  const [userId, setUserId] = useState(null)

  const [showUpload, setShowUpload] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [deletingBookId, setDeletingBookId] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)

  const [form, setForm] = useState({
    title: '',
    author: '',
    category: '',
    description: ''
  })

  const [message, setMessage] = useState('')

  useEffect(() => {
    loadLibrary()
  }, [])

  // LOAD LIBRARY
  async function loadLibrary() {
    setLoading(true)

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser()

      if (authError || !authData?.user) {
        setMessage('Please log in to access your library.')
        setBooks([])
        return
      }

      const user = authData.user
      setUserId(user.id)

      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setBooks(data || [])

    } catch (error) {
      console.error('Library loading error:', error)
      setMessage(error.message || 'Unable to load your library.')
    } finally {
      setLoading(false)
    }
  }

  // HANDLE PDF SELECTION
  function handleFileChange(event) {
    const file = event.target.files?.[0]

    if (!file) return

    if (
      file.type !== 'application/pdf' &&
      !file.name.toLowerCase().endsWith('.pdf')
    ) {
      setMessage('Please select a PDF file.')
      setSelectedFile(null)
      return
    }

    // Maximum upload size: 20 MB
    if (file.size > 20 * 1024 * 1024) {
      setMessage('PDF must be smaller than 20 MB.')
      setSelectedFile(null)
      return
    }

    setSelectedFile(file)
    setMessage('')

    if (!form.title.trim()) {
      setForm(previous => ({
        ...previous,
        title: file.name.replace(/\.pdf$/i, '')
      }))
    }
  }

  // UPLOAD BOOK
  async function handleUpload(event) {
    event.preventDefault()

    if (!selectedFile || !userId) {
      setMessage('Please select a PDF file and log in.')
      return
    }

    if (!form.title.trim()) {
      setMessage('Please enter a book title.')
      return
    }

    setUploading(true)
    setMessage('')

    let storagePath = null

    try {
      const safeFileName = selectedFile.name
        .replace(/[^a-zA-Z0-9._-]/g, '_')

      const uniqueName =
        `${crypto.randomUUID()}-${safeFileName}`

      storagePath = `${userId}/${uniqueName}`

      // Upload PDF to private Supabase Storage
      const { error: storageError } = await supabase
        .storage
        .from('user-books')
        .upload(storagePath, selectedFile, {
          cacheControl: '3600',
          upsert: false,
          contentType: 'application/pdf'
        })

      if (storageError) throw storageError

      // Insert book metadata into database
      const { data: bookData, error: databaseError } =
        await supabase
          .from('books')
          .insert({
            title: form.title.trim(),
            author: form.author.trim() || null,
            category: form.category.trim() || 'General',
            description: form.description.trim() || null,
            pdf_url: storagePath,
            uploaded_by: userId,
            is_public: false
          })
          .select()
          .single()

      if (databaseError) {
        // Roll back storage upload if database insertion fails
        const { error: cleanupError } = await supabase
          .storage
          .from('user-books')
          .remove([storagePath])

        if (cleanupError) {
          console.error('Upload rollback failed:', cleanupError)
        }

        throw databaseError
      }

      setBooks(previous => [bookData, ...previous])

      setForm({
        title: '',
        author: '',
        category: '',
        description: ''
      })

      setSelectedFile(null)
      setShowUpload(false)
      setActiveTab('uploads')
      setMessage('Book uploaded successfully!')

    } catch (error) {
      console.error('Book upload error:', error)
      setMessage(error.message || 'Book upload failed.')
    } finally {
      setUploading(false)
    }
  }

  // DELETE BOOK
  async function handleDelete(book) {
    if (deletingBookId !== null) return

    if (!userId) {
      setMessage('Please log in again.')
      return
    }

    const confirmed = window.confirm(
      `Delete "${book.title}" from your library?`
    )

    if (!confirmed) return

    setDeletingBookId(book.id)
    setMessage('Deleting book...')

    try {
      // Verify ownership before deletion
      if (book.uploaded_by !== userId) {
        throw new Error('You are not authorized to delete this book.')
      }

      // STEP 1: Delete database record
      const { data: deletedRows, error: databaseError } =
        await supabase
          .from('books')
          .delete()
          .eq('id', book.id)
          .eq('uploaded_by', userId)
          .select('id')

      if (databaseError) throw databaseError

      // Check whether a record was actually deleted
      if (!deletedRows || deletedRows.length === 0) {
        throw new Error(
          'Book was not deleted. Check your Supabase DELETE RLS policy and book ownership.'
        )
      }

      // STEP 2: Update frontend after confirmed database deletion
      setBooks(previous =>
        previous.filter(item => item.id !== book.id)
      )

      // STEP 3: Delete associated PDF from Storage
      if (book.pdf_url) {
        const { error: storageError } = await supabase
          .storage
          .from('user-books')
          .remove([book.pdf_url])

        if (storageError) {
          console.error('Storage cleanup error:', storageError)

          setMessage(
            'Book record deleted, but PDF cleanup failed: ' +
            storageError.message
          )

          return
        }
      }

      setMessage('Book deleted successfully!')

    } catch (error) {
      console.error('Book deletion error:', error)

      setMessage(
        error.message || 'Unable to delete book.'
      )
    } finally {
      setDeletingBookId(null)
    }
  }

  // FILTER BOOKS
  const visibleBooks = books.filter(book =>
    activeTab === 'discover'
      ? book.is_public
      : book.uploaded_by === userId
  )

  return (
    <main className="library-page">

      {/* NAVIGATION */}
      <nav className="library-nav">
        <Link to="/dashboard" className="library-brand">
          <span className="brand-mark">B.</span>
          BOOKMIND
        </Link>

        <Link to="/dashboard" className="library-back">
          ← Dashboard
        </Link>
      </nav>

      <section className="library-content">

        {/* PAGE HEADING */}
        <div className="library-heading">
          <span className="library-eyebrow">
            YOUR KNOWLEDGE COLLECTION
          </span>

          <h1>My Library<span>.</span></h1>

          <p>
            Discover new books or explore your personal collection.
          </p>
        </div>

        {/* UPLOAD BUTTON */}
        <div className="library-actions">
          <button
            className="library-upload-button"
            onClick={() => {
              setMessage('')
              setShowUpload(previous => !previous)
            }}
          >
            + Add a Book
          </button>
        </div>

        {/* STATUS MESSAGE */}
        {message && (
          <div className="library-message" role="status">
            {message}
          </div>
        )}

        {/* UPLOAD FORM */}
        {showUpload && (
          <form
            className="library-upload-form"
            onSubmit={handleUpload}
          >
            <h2>Upload a PDF</h2>

            <label>
              Choose PDF file

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                required
              />
            </label>

            {selectedFile && (
              <p className="selected-file">
                Selected: {selectedFile.name}
              </p>
            )}

            <label>
              Book title *

              <input
                type="text"
                value={form.title}
                onChange={event =>
                  setForm({
                    ...form,
                    title: event.target.value
                  })
                }
                placeholder="Enter book title"
                required
              />
            </label>

            <label>
              Author

              <input
                type="text"
                value={form.author}
                onChange={event =>
                  setForm({
                    ...form,
                    author: event.target.value
                  })
                }
                placeholder="Enter author name"
              />
            </label>

            <label>
              Category

              <input
                type="text"
                value={form.category}
                onChange={event =>
                  setForm({
                    ...form,
                    category: event.target.value
                  })
                }
                placeholder="Science, Technology, Fiction..."
              />
            </label>

            <label>
              Description

              <textarea
                value={form.description}
                onChange={event =>
                  setForm({
                    ...form,
                    description: event.target.value
                  })
                }
                placeholder="A short description..."
                rows="3"
              />
            </label>

            <p className="library-private-note">
              🔒 Your uploaded PDF will be private.
            </p>

            <div className="library-form-actions">
              <button
                type="submit"
                disabled={uploading || !selectedFile}
              >
                {uploading ? 'Uploading...' : 'Upload Book'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowUpload(false)
                  setSelectedFile(null)
                  setMessage('')
                }}
                disabled={uploading}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* LIBRARY TABS */}
        <div className="library-tabs">

          <button
            className={activeTab === 'discover' ? 'active' : ''}
            onClick={() => setActiveTab('discover')}
          >
            📚 Explore Books
          </button>

          <button
            className={activeTab === 'uploads' ? 'active' : ''}
            onClick={() => setActiveTab('uploads')}
          >
            ☁️ My Uploads
          </button>

        </div>

        {/* SECTION HEADING */}
        <div className="library-section-heading">
          <h2>
            {activeTab === 'discover'
              ? 'Discover Books'
              : 'Your Personal Books'}
          </h2>

          <span>{visibleBooks.length} books</span>
        </div>

        {/* BOOK COLLECTION */}
        {loading ? (
          <div className="library-empty">
            Loading your library...
          </div>

        ) : visibleBooks.length === 0 ? (
          <div className="library-empty">
            <span>📖</span>

            <h3>No books found yet.</h3>

            <p>
              {activeTab === 'discover'
                ? 'New books will appear here when they are published.'
                : 'Your uploaded books will appear here.'}
            </p>
          </div>

        ) : (
          <div className="library-grid">

            {visibleBooks.map(book => (
              <article
                className="library-book"
                key={book.id}
              >

                {/* BOOK COVER */}
                {book.cover_url ? (
                  <img
                    src={book.cover_url}
                    alt={book.title}
                  />
                ) : (
                  <div className="library-book-cover">
                    📖
                  </div>
                )}

                {/* BOOK INFORMATION */}
                <div className="library-book-info">

                  <h3>{book.title}</h3>

                  <p>
                    {book.author || 'Unknown author'}
                  </p>

                  <span>
                    {book.category || 'General'}
                  </span>

                  {/* DELETE BUTTON - OWN BOOKS ONLY */}
                  {book.uploaded_by === userId && (
                    <button
                      className="library-delete-button"
                      onClick={() => handleDelete(book)}
                      disabled={deletingBookId !== null}
                    >
                      {deletingBookId === book.id
                        ? 'Deleting...'
                        : 'Delete book'}
                    </button>
                  )}

                </div>

              </article>
            ))}

          </div>
        )}

      </section>
    </main>
  )
}

export default Library
