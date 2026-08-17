import { useTablePagination } from '@/pages/Order/model/tableHomePagination.store'

type Props = {
  pages: number,
  itemsPerPage: number,
  totalItems: number
}

export default function Pagination ({ pages, itemsPerPage, totalItems }: Props) {
  const { currentPage, setCurrentPage } = useTablePagination()
  const activeClass = "relative z-10 inline-flex items-center bg-indigo-600 px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
  const normalClass = "relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"

  return (
    <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-700">
            Mostrando <span className="font-medium">1</span> à  <span className="font-medium">{itemsPerPage}</span> de{' '}
            <span className="font-medium">{totalItems}</span> resultados
          </p>
        </div>
        <div>
          <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md shadow-xs">
            {/* Current: "z-10 bg-indigo-600 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600", Default: "text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50 focus:outline-offset-0" */}
            {new Array(pages).fill(0).map((_value, i) => {
              return (
                <button
                  className={currentPage === i ? activeClass : normalClass}
                  onClick={() => setCurrentPage(i)}
                >
                  {i + 1}
                </button>
              )
            })}
          </nav>
        </div>
      </div>
    </div>
  )
}
