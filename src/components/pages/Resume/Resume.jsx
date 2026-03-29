// import
import './Resume.css'
import { ResumeMidSwiper } from './ResumeSwipers/ResumeMidSwiper';
import { ResumeSwiper } from './ResumeSwipers/ResumeSwiper';

export const Resume = ({ resumeData, width }) => {
    return width > 700 ? (
        // desktop view
        <div
            className="resume__container"
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: width > 1140 ? '0' : 'var(--48px)',
                marginBottom: width < 1140 ? 'var(--48px)' : '0'
            }}
        >
            <div
                className="resume-start"
                style={{
                    display: width > 1140 ? 'flex' : 'grid',
                    gridTemplate: 'repeat(2, 1fr) / repeat(2, 1fr)',
                    gap: 'var(--10px)'
                }}
            >
                <div
                    className="personal-box resume-item default-box"
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        marginBottom: width > 1140 ? 'var(--48px)' : '0'
                    }}
                >
                    <h3 className='personal-box_title'>Personal Information</h3>
                    <h4 className='personal-box_title'>Armen Vardanyan</h4>
                    <h5 className='personal-box_text'>Frontend Developer</h5>
                    <span className='personal-box_text'>📍 Yerevan, Armenia</span>
                    <span className='personal-box_text'>📞 +374 96 312 779</span>
                    <span className='personal-box_text'>🌐 Portfolio: <a href="#">MyPortfolio.com</a></span>
                </div>

                {resumeData.skill.map((item) => (
                    <div
                        key={item.id}
                        className="skill-item resume-item default-box"
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--10px)',
                            marginBottom: width > 1140 ? 'var(--48px)' : '0'
                        }}
                    >
                        <h3
                            style={{
                                fontSize: 'var(--18pxfont)'
                            }}
                        >
                            {item.title}
                        </h3>
                        {item.text.map((textData, index) => (
                            <p
                                key={index}
                                style={{
                                    fontSize: 'var(--16pxfont)'
                                }}
                            >
                                • {textData}
                            </p>
                        ))}
                    </div>
                ))}
            </div>
            <div
                className="resume-mid resume-item default-box"
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--10px)',
                    marginBottom: width > 1140 ? 'var(--48px)' : '0'
                }}
            >
                <h3 className='profile-title'>Profile</h3>
                <p className='profile-description'>Passionate and self-driven Frontend Developer with a strong interest in building modern, high-performance web applications. I specialize in creating responsive, visually appealing, and user-friendly interfaces using JavaScript and modern web technologies.</p>
                <p className='profile-description'>I enjoy solving complex problems, optimizing performance, and continuously improving my skills. My goal is to deliver clean, efficient, and scalable solutions while contributing value to every project I work on.</p>
            </div>
            <div
                className="resume-mid"
                style={{
                    display: width > 1140 ? 'flex' : 'grid',
                    gridTemplate: 'repeat(2, 1fr) / repeat(2, 1fr)',
                    gap: 'var(--10px)'
                }}
            >
                {resumeData.info.map((i) => (
                    <div
                        key={i.id}
                        className="resume-item default-box"
                        style={{
                            marginBottom: width > 1140 ? 'var(--48px)' : '0'
                        }}
                    >
                        <h3 className='profile-title'>{i.title}</h3>
                        {i.listItem.map((e, index) => (
                            <p key={index} className="profile-description">{e}</p>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    ) : (
        // mobile view
        <div
            className="resume"
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: width > 1140 ? '0' : 'var(--48px)',
                marginBottom: width < 1140 ? 'var(--48px)' : '0'
            }}
        >
            <ResumeSwiper width={width} resumeData={resumeData} />
            <div
                className="resume-mid r__container"
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--10px)',
                    marginBottom: width > 1140 ? 'var(--48px)' : '0'
                }}
            >
                <div className="resume-item default-box">
                    <h3 className='profile-title'>Profile</h3>
                    <p className='profile-description'>Passionate and self-driven Frontend Developer with a strong interest in building modern, high-performance web applications. I specialize in creating responsive, visually appealing, and user-friendly interfaces using JavaScript and modern web technologies.</p>
                    <p className='profile-description'>I enjoy solving complex problems, optimizing performance, and continuously improving my skills. My goal is to deliver clean, efficient, and scalable solutions while contributing value to every project I work on.</p>
                </div>
            </div>
            <ResumeMidSwiper width={width} resumeData={resumeData} />
        </div>
    )
}