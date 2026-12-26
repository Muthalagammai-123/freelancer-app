import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { portfolio as defaultPortfolio } from '@/data/mockData'
import {
  savePostMedia,
  deletePostMedia,
  hydratePostMedia,
  stripPostMediaBlobs,
  mergePosts,
} from '@/lib/postMedia'
import { api, getToken } from '@/lib/api'

const STORAGE_KEY = 'talentstage-portfolio'
const PHOTO_KEY = 'talentstage-profile-photo'

export const emptyProject = () => ({
  id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  title: '',
  description: '',
  link: '',
  live: '',
  image: 'gradient-1',
})

export const defaultState = {
  ...defaultPortfolio,
  profilePhoto: null,
  description: defaultPortfolio.bio,
  interests: ['Web Development', 'SaaS', 'AI Integration'],
  certifications: [
    { id: 'c1', name: 'AWS Solutions Architect', issuer: 'Amazon', year: '2023' },
  ],
  posts: [],
  projects: (defaultPortfolio.projects || []).map((p, i) => ({
    ...p,
    id: p.id || `proj-default-${i}`,
    description: p.description || '',
  })),
}

function calcCompletion(data) {
  let filled = 0
  const total = 10
  if (data.profilePhoto) filled++
  if (data.name?.trim()) filled++
  if (data.bio?.trim()) filled++
  if (data.description?.trim()) filled++
  if (data.skills?.length) filled++
  if (data.interests?.length) filled++
  if (data.education?.length) filled++
  if (data.certifications?.length) filled++
  if (data.projects?.length) filled++
  if (data.posts?.length) filled++
  return Math.round((filled / total) * 100)
}

function loadPhoto() {
  try {
    return localStorage.getItem(PHOTO_KEY) || sessionStorage.getItem(PHOTO_KEY)
  } catch {
    return null
  }
}

function savePhoto(profilePhoto) {
  try {
    if (profilePhoto) {
      localStorage.setItem(PHOTO_KEY, profilePhoto)
      sessionStorage.setItem(PHOTO_KEY, profilePhoto)
    } else {
      localStorage.removeItem(PHOTO_KEY)
      sessionStorage.removeItem(PHOTO_KEY)
    }
    return true
  } catch {
    try {
      if (profilePhoto) sessionStorage.setItem(PHOTO_KEY, profilePhoto)
      else sessionStorage.removeItem(PHOTO_KEY)
      return true
    } catch {
      return false
    }
  }
}

function migrateLegacyPostMedia() {
  try {
    const legacy = JSON.parse(localStorage.getItem('talentstage-post-media') || sessionStorage.getItem('talentstage-post-media') || '{}')
    Object.entries(legacy).forEach(([id, dataUrl]) => {
      if (dataUrl) savePostMedia(id, dataUrl)
    })
  } catch {
    /* ignore */
  }
}

function loadPortfolio() {
  migrateLegacyPostMedia()
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const photo = loadPhoto()
    if (saved) {
      const parsed = JSON.parse(saved)
      return {
        ...defaultState,
        ...parsed,
        profilePhoto: photo || null,
        projects: (parsed.projects || defaultState.projects).map((p, i) => ({
          ...p,
          id: p.id || `proj-${i}`,
        })),
        posts: hydratePostMedia(parsed.posts || []),
      }
    }
    if (photo) return { ...defaultState, profilePhoto: photo }
  } catch {
    /* ignore */
  }
  return { ...defaultState }
}

function persistPortfolio(data) {
  const completion = calcCompletion(data)
  const next = { ...data, completion }
  const { profilePhoto, ...rest } = next

  if (profilePhoto && !savePhoto(profilePhoto)) {
    return { error: 'Photo too large — try a smaller image (under 1MB).' }
  }
  if (!profilePhoto) savePhoto(null)

  try {
    const toStore = { ...rest, posts: stripPostMediaBlobs(rest.posts) }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore))
  } catch (e) {
    console.error('Failed to save portfolio', e)
    return { error: 'Save failed — storage full. Try a smaller photo.' }
  }
  return { data: next, error: null }
}

function stripPhotoForApi(data) {
  const { profilePhoto, ...rest } = data
  return { ...rest, posts: stripPostMediaBlobs(rest.posts) }
}

const PortfolioContext = createContext(null)

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(loadPortfolio)
  const [saveError, setSaveError] = useState(null)
  const [lastSaved, setLastSaved] = useState(null)
  const syncTimer = useRef(null)
  const apiLoaded = useRef(false)

  useEffect(() => {
    if (!getToken() || apiLoaded.current) return
    api
      .getPortfolio()
      .then(({ portfolio: p }) => {
        if (p) {
          const photo = loadPhoto()
          setPortfolio((prev) => ({
            ...prev,
            ...p,
            profilePhoto: photo || prev.profilePhoto,
            posts: mergePosts(p.posts, prev.posts),
          }))
        }
      })
      .catch(() => {})
      .finally(() => {
        apiLoaded.current = true
      })
  }, [])

  const syncToApi = useCallback((data) => {
    if (!getToken()) return
    clearTimeout(syncTimer.current)
    syncTimer.current = setTimeout(() => {
      api.savePortfolio(stripPhotoForApi(data), data.aiScore).catch((err) => {
        console.warn('Portfolio sync:', err.message)
      })
    }, 800)
  }, [])

  const applySave = useCallback(
    (updater) => {
      setPortfolio((prev) => {
        const draft = typeof updater === 'function' ? updater(prev) : updater
        const result = persistPortfolio(draft)
        if (result.error) {
          setSaveError(result.error)
          return prev
        }
        setSaveError(null)
        setLastSaved(Date.now())
        syncToApi(result.data)
        return result.data
      })
    },
    [syncToApi]
  )

  const updatePortfolio = useCallback(
    (updates) => {
      applySave((prev) => ({ ...prev, ...updates }))
    },
    [applySave]
  )

  const setProfilePhoto = useCallback(
    (profilePhoto) => {
      applySave((prev) => ({ ...prev, profilePhoto }))
    },
    [applySave]
  )

  const addProject = useCallback(() => {
    applySave((prev) => ({
      ...prev,
      projects: [...(prev.projects || []), emptyProject()],
    }))
  }, [applySave])

  const updateProject = useCallback(
    (id, field, value) => {
      applySave((prev) => ({
        ...prev,
        projects: (prev.projects || []).map((p) => (p.id === id ? { ...p, [field]: value } : p)),
      }))
    },
    [applySave]
  )

  const removeProject = useCallback(
    (id) => {
      applySave((prev) => ({
        ...prev,
        projects: (prev.projects || []).filter((p) => p.id !== id),
      }))
    },
    [applySave]
  )

  const addEducation = useCallback(() => {
    applySave((prev) => ({
      ...prev,
      education: [...(prev.education || []), { school: '', degree: '', year: '' }],
    }))
  }, [applySave])

  const updateEducation = useCallback(
    (index, field, value) => {
      applySave((prev) => {
        const education = [...(prev.education || [])]
        education[index] = { ...education[index], [field]: value }
        return { ...prev, education }
      })
    },
    [applySave]
  )

  const removeEducation = useCallback(
    (index) => {
      applySave((prev) => ({
        ...prev,
        education: (prev.education || []).filter((_, i) => i !== index),
      }))
    },
    [applySave]
  )

  const addCertification = useCallback(() => {
    applySave((prev) => ({
      ...prev,
      certifications: [
        ...(prev.certifications || []),
        { id: `c-${Date.now()}`, name: '', issuer: '', year: '' },
      ],
    }))
  }, [applySave])

  const updateCertification = useCallback(
    (index, field, value) => {
      applySave((prev) => {
        const certifications = [...(prev.certifications || [])]
        certifications[index] = { ...certifications[index], [field]: value }
        return { ...prev, certifications }
      })
    },
    [applySave]
  )

  const removeCertification = useCallback(
    (index) => {
      applySave((prev) => ({
        ...prev,
        certifications: (prev.certifications || []).filter((_, i) => i !== index),
      }))
    },
    [applySave]
  )

  const addPost = useCallback(
    ({ content = '', attachments = [] }) => {
      if (!attachments.length && !content.trim()) return
      const refs = []
      try {
        for (const { id, type, name, dataUrl } of attachments) {
          if (!dataUrl) {
            setSaveError('Upload failed — try again.')
            return
          }
          savePostMedia(id, dataUrl)
          refs.push({ id, type, name, dataUrl })
        }
      } catch (e) {
        setSaveError(e.message || 'Could not save media.')
        return
      }
      applySave((prev) => {
        const post = {
          id: `post-${Date.now()}`,
          content,
          media: refs,
          createdAt: new Date().toISOString(),
        }
        return { ...prev, posts: [post, ...(prev.posts || [])] }
      })
    },
    [applySave]
  )

  const deletePost = useCallback(
    (postId) => {
      applySave((prev) => {
        const post = (prev.posts || []).find((p) => p.id === postId)
        if (post?.media?.length) deletePostMedia(post.media.map((m) => m.id))
        return { ...prev, posts: (prev.posts || []).filter((p) => p.id !== postId) }
      })
    },
    [applySave]
  )

  const resetPortfolio = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(PHOTO_KEY)
    sessionStorage.removeItem(PHOTO_KEY)
    setPortfolio(defaultState)
    setSaveError(null)
  }, [])

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        saveError,
        lastSaved,
        updatePortfolio,
        setProfilePhoto,
        addProject,
        updateProject,
        removeProject,
        addEducation,
        updateEducation,
        removeEducation,
        addCertification,
        updateCertification,
        removeCertification,
        addPost,
        deletePost,
        resetPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider')
  return ctx
}
