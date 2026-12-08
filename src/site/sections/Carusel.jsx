function    Carusel() {
  return (
    <div className="relative">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-1/2 h-1 bg-gray-300"></div>
      </div>
      <div className="relative z-10 flex justify-between">
        <button className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          <span className="sr-only">Previous</span>
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d     ="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          <span className="sr-only">Next</span>
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d     ="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}   