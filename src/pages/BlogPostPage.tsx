import { useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { selectBlog, getRelatedBlogs, getSelectedBlog } from '../blogSlice';
import BlogDetail from '../components/BlogDetail';
import BlogCard from '../components/BlogCard';
import NewsletterSection from '../components/NewsletterSection';

const BlogPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const { theme } = useSelector((state: RootState) => state.ui);
  
  const selectedBlog = useSelector(getSelectedBlog);
  const relatedBlogs = useSelector(getRelatedBlogs);

  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-[#090D1F]' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-[#1A1A1A]';

  const handleSubscribe = useCallback((email: string) => {
    alert(`Thank you for subscribing with ${email}!`);
  }, []);

  useEffect(() => {
    if (id) {
      dispatch(selectBlog(Number(id)));
    }
  }, [id, dispatch]);

  if (!selectedBlog) {
    return (
      <div className={`min-h-screen ${bgColor} ${textColor} flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6941C6] mx-auto"></div>
          <p className="mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgColor} ${textColor}`}>
      <div className="container mx-auto px-6 py-5 md:px-10 md:py-10 lg:px-25">
      
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Blog Detail*/}
          <main className="lg:col-span-7 xl:col-span-8 order-2 lg:order-1">
            <BlogDetail blogId={selectedBlog.id} />
          </main>

          {/* Suggested Blogs */}
          <aside className="lg:col-span-5 xl:col-span-4 order-1 lg:order-0 self-start">
            {/* title */}
            <div className="inline-block mb-8">
              <h2 className="text-2xl font-semibold">
                Recent Blog Posts
              </h2>
            </div>
            <div className="sticky top-10">
              <div className="space-y-6">
                {relatedBlogs.length > 0 ? (
                  relatedBlogs.map((blog) => (
                    <BlogCard
                      key={blog.id}
                      id={blog.id}
                      coverImage={blog.coverImage}
                      title={blog.title}
                      author={blog.author}
                      date={blog.date}
                      day={blog.day}
                      shortDescription={blog.shortDescription}
                      categories={blog.categories}
                      theme={theme as "light" | "dark"}
                    />
                  ))
                ) : (
                  <div className={`text-center py-10 ${textColor}`}>
                    <p className="text-lg">No related posts found</p>
                    <p className="text-sm mt-2">Try checking other categories</p>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Newsletter Section*/}
        <div className="mt-12 flex justify-end order-3">
          <div className='w-full max-w-4xl'>
            <NewsletterSection onSubscribe={handleSubscribe} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;