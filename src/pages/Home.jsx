import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCourses } from '../Slices/courseSlice'
import { Link } from 'react-router-dom'

function Home() {
  const dispatch = useDispatch()
  const { courses } = useSelector(state => state.courses)

  useEffect(() => {
    dispatch(fetchCourses())
  }, [dispatch])

  return (
    <div className="home-wrapper">
      <style>{`
        .home-wrapper {
          padding: 40px 20px;
          background-color: #f4f7f6;
          min-height: 100vh;
          font-family: 'Segoe UI', sans-serif;
        }

        .main-title {
          text-align: center;
          color: #2c3e50;
          margin-bottom: 40px;
          font-weight: 700;
          font-size: 2.5rem;
          position: relative;
        }

        .main-title::after {
          content: '';
          display: block;
          width: 50px;
          height: 4px;
          background: #3498db; /* Même bleu que le bouton pour le rappel */
          margin: 10px auto;
          border-radius: 2px;
        }

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 30px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .course-card {
          background: white;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
          border: 1px solid #eee;
        }

        .course-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.1);
        }

        .card-content {
          padding: 25px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .course-title {
          font-size: 1.4rem;
          color: #333;
          margin-bottom: 15px;
          font-weight: 600;
        }

        .course-desc {
          color: #666;
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 25px;
          flex-grow: 1;
        }

        /* BOUTON BLEU */
        .view-btn {
          align-self: flex-start;
          /* Joli dégradé bleu */
          background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
          color: white;
          padding: 10px 25px;
          border-radius: 25px;
          text-decoration: none;
          font-weight: 500;
          transition: opacity 0.2s, transform 0.2s;
          border: none;
          box-shadow: 0 4px 6px rgba(52, 152, 219, 0.3);
        }

        .view-btn:hover {
          opacity: 0.9;
          transform: translateY(-1px);
          color: white;
        }
      `}</style>

      <h2 className="main-title">Available Courses</h2>
      
      <div className="courses-grid">
        {courses.map(course => (
          <div className="course-card" key={course.id}>
            <div className="card-content">
              <h5 className="course-title">{course.title}</h5>
              <p className="course-desc">
                {course.description.length > 120 
                  ? course.description.substring(0, 120) + '...' 
                  : course.description}
              </p>
              <Link to={`/courses/${course.id}`} className="view-btn">
                View Course
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home