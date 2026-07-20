import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import blogs from "../data/blogs.json";
import type { RootState } from "../store";
import type { Blog, BlogState } from "../interfaces";

const initialState: BlogState = {
  blogs: blogs as Blog[],
  selectedBlogId: null,
};

const blogSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {
    selectBlog(state, action: PayloadAction<number>) {
      state.selectedBlogId = action.payload;
    },
    clearSelectedBlog(state) {
      state.selectedBlogId = null;
    },
  },
});

export const { selectBlog, clearSelectedBlog } = blogSlice.actions;
export default blogSlice.reducer;

// All blogs
export const getAllBlogs = (state: RootState) => state.blogs.blogs;

// Recent 4 blogs
export const getRecentBlogs = (state: RootState) =>
  state.blogs.blogs.slice(-4);

// Blog by id
export const getBlogById = (state: RootState, blogId: number) =>
  state.blogs.blogs.find((blog) => blog.id === blogId);

// Selected blog
export const getSelectedBlog = (state: RootState) => {
  if (state.blogs.selectedBlogId === null) return null;

  return state.blogs.blogs.find(
    (blog) => blog.id === state.blogs.selectedBlogId
  );
};

// Related blogs
export const getRelatedBlogs = (state: RootState) => {
  const selectedBlog = getSelectedBlog(state);

  if (!selectedBlog) return [];

  const selectedCategoryNames = selectedBlog.categories.map(
    (blog) => blog.name
  );

  return state.blogs.blogs.filter(
    (blog) =>
      blog.id !== selectedBlog.id &&
      blog.categories.some((category) =>
        selectedCategoryNames.includes(category.name)
      )
  );
};

// Blogs by category
export const getBlogsByCategory = (
  state: RootState,
  category?: string
) => {
  const selectedBlog = getSelectedBlog(state);

  if (!selectedBlog) return [];

  const targetCategory =
    category ?? selectedBlog.categories[0]?.name;

  if (!targetCategory) return [];

  return state.blogs.blogs.filter(
    (blog) =>
      blog.id !== selectedBlog.id &&
      blog.categories.some(
        (blog) =>
          blog.name.toLowerCase() ===
          targetCategory.toLowerCase()
      )
  );
};

// All categories
export const getAllCategories = (state: RootState) => {
  const categories = new Set<string>();

  state.blogs.blogs.forEach((blog) => {
    blog.categories.forEach((b) => categories.add(b.name));
  });

  return Array.from(categories).sort();
};