// imports
import './Blog.css'
import { boxRadius } from '../../styles/style'


export const Blog = ({ blogData }) => {
    return (
        // container
        <div
            className="blog blog__container"
            style={{
                marginBottom: 'var(--48px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--16px)'
            }}
        >
            {/* start */}
            <div
                className="blog-start_box default-box"
                style={{
                    ...boxRadius,
                    padding: 'var(--24px)'
                }}
            >
                <h3 className='find-title'>Welcome to my Blog</h3>
                <p className='find-text'>Here I share my thoughts about web development, design, performance optimization, and modern frontend technologies.</p>
                <p className='find-text'>This blog is a place where I document my learning journey, experiments, and practical tips that I discover while building real projects.</p>
            </div>

            {/* mid */}
            <div
                className="blog-end_box default-box"
                style={{
                    ...boxRadius,
                    padding: 'var(--24px)'
                }}
            >
                {blogData.find.map((t, index) => (
                    <div key={index}>
                        <h3 className='find-title' key={index} >{t.title}</h3>
                        {t.description.map((e, index) => (
                            <p key={index} className="find-text">• {e}</p>
                        ))}
                    </div>
                ))}
            </div>

            {/* end */}
            <div
                className="blog-end_box default-box"
                style={{
                    ...boxRadius,
                    padding: 'var(--24px)'
                }}
            >

                <div className='blog-mid_item'>
                    <h3 className='find-title'>Personal touch</h3>
                    <p className="find-text">I created this blog to improve my skills and share knowledge with others.</p>
                    <p className="find-text">Every post is based on real experience and practice, not just theory.</p>
                </div>
            </div>
            <div
                className="blog-end_box default-box"
                style={{
                    ...boxRadius,
                    padding: 'var(--24px)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--16px)'
                }}
            >

                {blogData.posts.map((g) => (
                    <div className='blog_end-text_item' key={g.id}>
                        <h3 className='find-title'>{g.title}</h3>
                        <p className="find-text">{g.description}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}