// import
import { slideBoxStyle } from "../../styles/style"
import { ProjectsSwiper } from "./ProjectsSwiper/ProjectsSwiper"
export const Projects = ({ projectsData, width }) => {

    return width > 600 ? (
        // desktop view
        <div
            className="project project__container"
            style={{
                display: 'grid',
                gridTemplate: width > 968 ? 'repeat(2, 1fr) / repeat(3, 1fr)' : 'repeat(3, 1fr) / repeat(2, 1fr)',
                gap: 'var(--30px)',
                marginBottom: 'var(--48px)'
            }}
        >
            {projectsData.blocks.map((item) => (
                <div
                    className="project-box default-box"
                    key={item.id}
                    style={{
                        ...slideBoxStyle,
                        display: 'flex',
                        flexDirection: 'column',
                        margin: 0
                    }}
                >
                    <img
                        className="project-box__img"
                        src={`./public/images/${item.href}.png`}
                        alt="Photo"
                        style={{
                            borderRadius: 'inherit',
                            width: '100%',
                            marginBottom: 'var(--16px)'
                        }}
                    />
                    <h4
                        className="project-box__title"
                        style={{
                            fontSize: 'var(--20pxfont)',
                            textAlign: 'start',
                            width: '100%'
                        }}
                    >
                        {item.title}
                    </h4>
                    <p
                        className="project-box__description"
                        style={{
                            fontSize: 'var(--16pxfont)'
                        }}
                    >
                        {item.description}
                    </p>
                </div>
            ))}
        </div>
    ) : (
        // mobile view
        <ProjectsSwiper projectsData={projectsData} width={width} />
    )
}