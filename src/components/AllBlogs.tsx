import { GrLinkNext, GrLinkPrevious } from "react-icons/gr"
import BlogCard from "./BlogCard"
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { getAllBlogs } from "../blogSlice";
import { getCurrentPage, getPageNumbers, goToPage, nextPage, previousPage } from "../paginationSlice";

const AllBlogs = () => {
    const { theme } = useSelector((state: RootState) => state.ui);
    const blogs = useSelector(getAllBlogs);
    const currentPage = useSelector(getCurrentPage);

    const blogsPerPage = 6;
    const totalPages = Math.ceil(blogs.length / blogsPerPage);
    const pageNumbers = getPageNumbers(currentPage, totalPages);
    const startIndex = (currentPage - 1) * blogsPerPage;
    const endIndex = startIndex + blogsPerPage;
    const currentBlogs = blogs.slice(startIndex, endIndex);

    const dispatch = useDispatch();

    return (
        <>
            <section className="py-12">
                <h2 className="text-2xl font-semibold mb-8">
                All blog posts
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentBlogs.map((blog) => (
                    <BlogCard
                    key={blog.id}
                    id={blog.id}
                    coverImage={import.meta.env.BASE_URL  + blog.coverImage}
                    title={blog.title}
                    author={blog.author}
                    date={blog.date}
                    shortDescription={blog.shortDescription}
                    categories={blog.categories}
                    theme={theme as "light" | "dark"}
                    />
                ))}
                </div>
            </section>

            <div className="flex flex-col gap-4 lg:flex-row items-center justify-between py-10">
                <button
                onClick={() => dispatch(previousPage())}
                disabled={currentPage === 1}
                >
                <div className="flex items-center gap-2">
                    <GrLinkPrevious />
                    Previous
                </div>
                </button>

            <div className="flex items-center gap-2">

                {pageNumbers.map((page, index) =>

                page === "..." ? (

                    <span key={index} className="w-10 h-10 flex items-center justify-center">
                    ...
                    </span>
                ) : (
                    <button
                    key={index}
                    onClick={() => dispatch(goToPage(page as number))}
                    className={`w-10 h-10 rounded-lg cursor-pointer ${
                        currentPage === page
                        ? "bg-[#F9F5FF] text-[#7F56D9] font-medium text-sm"
                        : "hover:text-[#7F56D9]"
                    }`}>
                    {page}
                    </button>

                )
                )}
            </div>

                <button
                onClick={() => dispatch(nextPage(totalPages))}
                disabled={currentPage === totalPages}
                >
                <div className="flex items-center gap-2">
                    Next
                    <GrLinkNext />
                </div>
                </button>
            </div>
        </>
    )
}

export default AllBlogs
