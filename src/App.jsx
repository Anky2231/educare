import { useState, useEffect } from 'react';
import axios from 'axios';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ title: '', category: '', price: '' });
  const [statusMessage, setStatusMessage] = useState('');

  // 1. GET API Call: Fetch initial courses on mount
  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then((response) => {
        const initialCourses = response.data.map((item, idx) => ({
          id: item.id,
          title: idx === 0 ? 'Full-Stack Web Development' : idx === 1 ? 'Data Science Fundamentals' : 'UI/UX Design Masterclass',
          category: idx === 0 ? 'Development' : idx === 1 ? 'Data' : 'Design',
          price: idx === 0 ? '$49' : idx === 1 ? '$59' : '$39',
        }));
        setCourses(initialCourses);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching courses:', err);
        setLoading(false);
      });
  }, []);

  // Form input handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 2. POST API Call: Create new course
  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.price) return;

    axios
      .post('https://jsonplaceholder.typicode.com/posts', formData)
      .then(() => {
        const newCourse = {
          id: Date.now(),
          title: formData.title,
          category: formData.category,
          price: `$${formData.price}`,
        };
        setCourses([newCourse, ...courses]);
        setFormData({ title: '', category: '', price: '' });
        setStatusMessage('Course successfully added!');
        setTimeout(() => setStatusMessage(''), 3000);
      })
      .catch((err) => console.error('Error posting course:', err));
  };

  // 3. DELETE API Call: Remove a course by ID
  const handleDeleteCourse = (id) => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(() => {
        // Filter out deleted course from local state
        setCourses((prev) => prev.filter((course) => course.id !== id));
        setStatusMessage('Course deleted successfully!');
        setTimeout(() => setStatusMessage(''), 3000);
      })
      .catch((err) => console.error('Error deleting course:', err));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-indigo-600 text-white py-4 px-6 shadow-md">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">EduCare</h1>
          <span className="text-xs bg-indigo-500 px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
            Course Management
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Form Section */}
        <section className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 h-fit">
          <h2 className="text-lg font-semibold mb-4 text-slate-700">Add New Course</h2>
          {statusMessage && (
            <div className="mb-3 text-sm text-indigo-700 bg-indigo-50 p-2 rounded">
              {statusMessage}
            </div>
          )}
          <form onSubmit={handleAddCourse} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g. React Beginner Guide"
                className="w-full px-3 py-2 border rounded-md text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                placeholder="e.g. Web Development"
                className="w-full px-3 py-2 border rounded-md text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Price ($)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="29"
                className="w-full px-3 py-2 border rounded-md text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 text-sm font-medium rounded-md transition"
            >
              Publish Course
            </button>
          </form>
        </section>

        {/* Course List Section */}
        <section className="md:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-slate-700">Active Courses</h2>
          {loading ? (
            <p className="text-sm text-slate-500">Loading courses...</p>
          ) : (
            <div className="space-y-3">
              {courses.length === 0 ? (
                <p className="text-sm text-slate-400">No courses available.</p>
              ) : (
                courses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-medium text-slate-800">{course.title}</h3>
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded mt-1 inline-block">
                        {course.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-bold text-indigo-600">{course.price}</span>
                      <button
                        onClick={() => handleDeleteCourse(course.id)}
                        className="text-xs bg-rose-50 hover:bg-rose-100 text-rose-600 font-medium px-2.5 py-1.5 rounded transition border border-rose-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}