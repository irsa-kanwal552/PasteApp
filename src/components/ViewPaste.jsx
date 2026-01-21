import React from "react"
import { useParams } from "react-router-dom"
import { useSelector } from "react-redux"

const ViewPaste = () => {
  const { id } = useParams()
  const allPastes = useSelector((state) => state.paste.pastes)
  const paste = allPastes.find((p) => p._id === id)

  if (!paste) {
    return (
      <div className="max-w-4xl mx-auto mt-20 text-center text-gray-500">
        Paste not found
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 mt-10">
      <div className="bg-white border border-gray-200 rounded-xl p-6">

        {/* Header */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            View Paste
          </h2>
          <p className="text-sm text-gray-500">
            Created on {paste.createdAt}
          </p>
        </div>

        {/* Title */}
        <input
          type="text"
          value={paste.title}
          disabled
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg
                     bg-gray-50 text-gray-800 cursor-not-allowed"
        />

        {/* Content */}
        <textarea
          value={paste.content}
          disabled
          rows={18}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none
                     bg-gray-50 text-gray-800 cursor-not-allowed leading-relaxed"
        />

      </div>
    </div>
  )
}

export default ViewPaste
