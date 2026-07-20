import AllBlogs from '../components/AllBlogs';
import NewsletterSetion from '../components/NewsletterSection';

const Newsletter = () => {
    const handleSubscribe = (email: string) => {
      alert(`Thank you for subscribing with ${email}!`);
    };
  return (
    <div className='px-6 md:px-10 lg:px-25'>
      {/* Newsletter Section */}
      <NewsletterSetion 
        onSubscribe={handleSubscribe}
      />
      <AllBlogs/>
    </div>
  )
}

export default Newsletter
