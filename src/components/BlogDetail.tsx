import { useSelector } from "react-redux";
import type { RootState } from "../store";
import type { BlogDetailProps, Link } from "../interfaces";

const renderText = ( text: string, boldWords: string[] = [], links: Link[] = []) => {
  const allWords = [
    ...boldWords,
    ...links.map((link) => link.word),
  ];

  const regex = new RegExp(`(${allWords.join("|")})`, "g");

  return text.split(regex).map((part, index) => {
    const link = links.find((item) => item.word === part);

    if (link) {
      return (
        <a key={index} href={link.url} className="underline">
          {part}
        </a>
      );
    }

    return (
      <span key={index} className={boldWords.includes(part) ? "font-bold" : ""}>
        {part}
      </span>
    );
  });
};

const BlogDetail = ({ blogId }: BlogDetailProps) => {
  const blog = useSelector((state: RootState) =>
    state.blogs.blogs.find((b) => b.id === blogId)
  );

  const { theme } = useSelector((state: RootState) => state.ui);

  const isDark = theme === "dark";
  const textColor = isDark ? "text-white" : "text-[#1A1A1A]";
  const bgColor = isDark ? "bg-[#090D1F]" : "bg-white";

  if (!blog) {
    return (
      <div className={`flex items-center justify-center h-full ${textColor}`}>
        Blog not found
      </div>
    );
  }

  return (
    <article className={`${bgColor} ${textColor}`}>
      {/* Day & Date */}
      <p className="text-[#6941C6] mb-8 font-semibold">
        {blog.day}, {blog.date}
      </p>

      {/* Title */}
      <h1 className={`text-4xl font-bold mb-6 ${textColor}`}>
        {blog.title}
      </h1>

      {/* Cover Image */}
      <div>
        <img
          src={import.meta.env.BASE_URL  + blog.coverImage}
          alt={blog.title}
          className="w-full object-cover h-106.5 my-3"
        />
      </div>

      {/* Short Description */}
      <p
        className={`leading-7 ${
          isDark ? "text-[#C0C5D0]" : "text-[#667085]"
        }`}
      >
        {blog.shortDescription}
      </p>

      {/* Sections */}
      {blog.sections.map((section, index) => (
        <section key={index} className="flex flex-col">
          {section.title && (
            <h2 className={`text-2xl font-bold ${textColor}`}>
              {section.title}
            </h2>
          )}

          {section.title2 && (
            <h3 className={`text-xl font-bold ${textColor}`}>
              {section.title2}
            </h3>
          )}

          {section.blocks.map((block, i) => (
            <div key={i} className="my-1">
              <p
                className={`
                  leading-7 mb-3
                  ${block.bold ? "font-bold text-lg" : ""}
                  ${block.center ? "text-center lg:px-36" : ""}
                  ${isDark ? "text-[#C0C5D0]" : "text-[#667085]"}
                `}
              >
                {renderText(
                  block.text,
                  block.boldWords,
                  block.links
                )}
              </p>

              {section.image &&
                section.imageAfterBlock === i && (
                  <img
                    src={import.meta.env.BASE_URL  + section.image}
                    alt={`Section ${index + 1}`}
                    className="w-full object-cover h-106.5 my-3"
                  />
                )}
            </div>
          ))}
        </section>
      ))}

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mt-8">
        {blog.categories.map((category, index) => (
          <span
            key={index}
            className={`px-3 py-1 rounded-full text-sm font-medium ${category.className}`}
          >
            {category.name}
          </span>
        ))}
      </div>
    </article>
  );
};

export default BlogDetail;