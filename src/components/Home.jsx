import React, { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { addToPaste, updateToPaste } from "../redux/pasteSlice"
import { useDispatch, useSelector } from "react-redux"

const Home = () => {
  const [title, setTitle] = useState("")
  const [value, setValue] = useState("")
  const [searchParams, setSearchParams] = useSearchParams()

  const pasteId = searchParams.get("pasteId")
  const dispatch = useDispatch()
  const allPastes = useSelector((state) => state.paste.pastes)

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId)
      if (paste) {
        setTitle(paste.title)
        setValue(paste.content)
      }
    }
  }, [pasteId, allPastes])

  function createPaste() {
    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: Date.now(),
    }

    pasteId ? dispatch(updateToPaste(paste)) : dispatch(addToPaste(paste))

    setTitle("")
    setValue("")
    setSearchParams({})
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-gray-900">
              {pasteId ? "Edit Paste" : "Create a New Paste"}
            </h1>
            <p className="text-gray-500 mt-2">
              Write, save, and manage your notes easily.
            </p>
          </div>

          {/* Title */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              
            </label>
            <input
              type="text"
              placeholder="Enter a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                         transition"
            />
          </div>

          {/* Content */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              
            </label>
            <textarea
              placeholder="Write your content here..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              rows={14}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                         transition resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              {pasteId
                ? "Editing existing paste"
                : `Created on ${new Date().toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}`}
            </p>

            <button
              onClick={createPaste}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3
                         text-white font-medium shadow-md hover:bg-blue-700
                         hover:shadow-lg transition-all duration-200"
            >
              {pasteId ? "Update Paste" : "Save Paste"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
