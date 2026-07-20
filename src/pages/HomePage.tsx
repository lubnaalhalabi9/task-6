import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { getRecentBlogs } from '../blogSlice';
import Hero from '../components/Hero';
import BlogCard from '../components/BlogCard';
import AllBlogs from '../components/AllBlogs';

const HomePage = () => {
  const { theme } = useSelector((state: RootState) => state.ui);
  const recentBlogs = useSelector(getRecentBlogs);

  const isDark = theme === "dark";
  const textColor = isDark ? "text-white" : "text-[#1A1A1A]";
  const bgColor = isDark ? "bg-[#090D1F]" : "bg-white";

  return (
    <div className={`px-6 md:px-10 lg:px-25 ${textColor} ${bgColor}`}>
      {/* Hero Section */}
      <section className="py-5 md:py-7 lg:py-10">
        <Hero title="THE BLOG" />
      </section>

      <section className="pb-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">
            Recent blog posts
          </h2>
        </div>
        
        {/* Layout: First post on left, second and third on right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* First blog post - Large vertical card on the left */}
          {recentBlogs[0] && (
            <BlogCard
              id={recentBlogs[0].id}
              coverImage={recentBlogs[0].coverImage}
              title={recentBlogs[0].title}
              author={recentBlogs[0].author}
              date={recentBlogs[0].date}
              shortDescription={recentBlogs[0].shortDescription}
              categories={recentBlogs[0].categories}
              theme={theme as "light" | "dark"}
            />
          )}
          
          {/* Second and third blog posts - Horizontal cards on the right */}
          <div className="flex flex-col gap-6">
            {recentBlogs[1] && (
              <BlogCard
                id={recentBlogs[1].id}
                coverImage={recentBlogs[1].coverImage}
                title={recentBlogs[1].title}
                author={recentBlogs[1].author}
                date={recentBlogs[1].date}
                shortDescription={recentBlogs[1].shortDescription}
                categories={recentBlogs[1].categories}
                theme={theme as "light" | "dark"}
                horizontal={true}
                size="small"
              />
            )}

            {recentBlogs[2] && (
              <BlogCard
                id={recentBlogs[2].id}
                coverImage={recentBlogs[2].coverImage}
                title={recentBlogs[2].title}
                author={recentBlogs[2].author}
                date={recentBlogs[2].date}
                shortDescription={recentBlogs[2].shortDescription}
                categories={recentBlogs[2].categories}
                theme={theme as "light" | "dark"}
                horizontal={true}
                size="small"
              />
            )}
          </div>
        </div>
        
        {/* Fourth blog post - Full width horizontal card at the bottom */}
        {recentBlogs[3] && (
          <BlogCard
            id={recentBlogs[3].id}
            coverImage={recentBlogs[3].coverImage}
            title={recentBlogs[3].title}
            author={recentBlogs[3].author}
            date={recentBlogs[3].date}
            shortDescription={recentBlogs[3].shortDescription}
            categories={recentBlogs[3].categories}
            theme={theme as "light" | "dark"}
            horizontal={true}
            size="large"
          />
        )}
      </section>

      <section>
        <AllBlogs/>
      </section>
    </div>
  );
};

export default HomePage;
