import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { removeFromPaste } from "../redux/pasteSlice"
import toast from "react-hot-toast"
import { Pencil, Eye, Trash2, Copy, Share2 } from "lucide-react"

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes)
  const [searchTerm, setSearchTerm] = useState("")
  const dispatch = useDispatch()

  const filteredData = pastes.filter(
    (paste) =>
      paste.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paste.content.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId))
    toast.success("Paste deleted")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900">All Pastes</h1>
          <p className="text-gray-500 mt-2">
            Search, view, edit, or manage your pastes
          </p>
        </div>

        {/* Search */}
        <input
          type="search"
          placeholder="Search pastes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full mb-8 rounded-xl border border-gray-300 px-4 py-3
                     focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        {/* Paste Cards */}
        <div className="flex flex-col gap-6">
          {filteredData.length > 0 ? (
            filteredData.map((paste) => (
              <div
                key={paste._id}
                className="relative bg-white rounded-2xl border border-gray-100
                           shadow-md hover:shadow-lg transition-all p-6"
              >
                {/* ICONS – TOP RIGHT */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <a
                    href={`/?pasteId=${paste._id}`}
                    className="icon-btn"
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </a>

                  <a
                    href={`/pastes/${paste._id}`}
                    className="icon-btn text-blue-600 bg-blue-50 hover:bg-blue-100"
                    title="View"
                  >
                    <Eye size={16} />
                  </a>

                  <button
                    onClick={() => handleDelete(paste._id)}
                    className="icon-btn text-red-600 bg-red-50 hover:bg-red-100"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste.content)
                      toast.success("Copied")
                    }}
                    className="icon-btn text-green-600 bg-green-50 hover:bg-green-100"
                    title="Copy"
                  >
                    <Copy size={16} />
                  </button>

                  <button
  onClick={() => {
    const shareUrl = `${window.location.origin}/pastes/${paste._id}`
    const shareData = {
      title: paste.title,
      text: `Check out this paste: ${paste.title}`,
      url: shareUrl
    }

    if (navigator.share && navigator.canShare?.(shareData)) {
      navigator.share(shareData)
        .then(() => toast.success("Shared successfully!"))
        .catch((err) => {
          if (err.name !== 'AbortError') {
            toast.error("Couldn't share")
          }
        })
    } else {
      // Fallback: copy link
      navigator.clipboard.writeText(shareUrl)
      toast.success("Link copied to clipboard!")
    }
  }}
  className="icon-btn text-purple-600 bg-purple-50 hover:bg-purple-100"
  title="Share"
>
  <Share2 size={16} />
</button>
                </div>

                {/* Content */}
                <h2 className="text-xl font-semibold text-gray-800 mb-2 pr-32">
                  {paste.title}
                </h2>

                <p className="text-gray-600 line-clamp-3 mb-4">
                  {paste.content}
                </p>

                {/* Date */}
                <p className="text-sm text-gray-400">
                  Created on{" "}
                  {new Date(paste.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center mt-10">
              No pastes found.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Paste
