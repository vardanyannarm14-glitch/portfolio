// import
import { boxRadius } from '../../styles/style'
import './Contact.css'

export const Contact = ({ contactData }) => {
    return (
        <div className="contact contact___container">
            {/* start */}
            <div
                className="contact-start default-box"
                style={{
                    ...boxRadius,
                    padding: 'var(--24px)',
                    marginBottom: 'var(--48px)'
                }}
            >
                <div className="info-box">
                    <div className="how">
                        <p className="contact-title">How I work:</p>
                        {contactData.info.how.map((r) => (
                            <p className={`contact-text contact-text-${r.id}`} key={r.id}>• {r.text}</p>
                        ))}
                    </div>
                    <div className="why">
                        <p className="contact-title">How I work:</p>
                        {contactData.info.why.map((r) => (
                            <p className={`contact-text contact-text-${r.id}`} key={r.id}>• {r.text}</p>
                        ))}
                    </div>
                    <div className="ava">
                        <p className="contact-title">How I work:</p>
                        {contactData.info.ava.map((r) => (
                            <p className={`contact-text contact-text-${r.id}`} key={r.id}>{r.text}</p>
                        ))}
                    </div>
                    <div className="cta">
                        <p className="contact-title">How I work:</p>
                        {contactData.info.cta.map((r) => (
                            <p className={`contact-text contact-text-${r.id}`} key={r.id}>{r.text}</p>
                        ))}
                    </div>
                </div>
            </div>

            {/* end */}
            <div
                className="contact-end default-box"
                style={{
                    padding: 'var(--24px)',
                    ...boxRadius
                }}
            >
                <p
                    className='contact-title'
                    style={{
                        marginBottom: 'var(--16px)'
                    }}
                >
                    I’m always open to meaningful conversations and exciting challenges.
                </p>
                <div className="contact-link-box">
                    {contactData.links.map((l) => (
                        <span className='href-box'>
                            <div className="start">
                                <img
                                    style={{
                                        width: 'var(--20px)',
                                        height: 'auto',
                                        gap: 'var(--14px)'
                                    }}
                                    src={`./public/images/${l.img}.png`} alt="Photo"
                                />
                                <p
                                    className='href-box__text'
                                    style={{
                                        fontFamily: 'Poppins-Medium'
                                    }}
                                >
                                    {l.text}:
                                </p>
                            </div>
                            <div className="end">
                                <a href={l.href} className='href-box__link href-box__text'>{l.hrefView}</a>
                            </div>
                        </span>
                    ))}
                </div>
            </div>

            {/* footer */}
            <p
                className='contact-text'
                style={{
                    textAlign: 'center',
                    marginBlock: 'var(--48px)'
                }}
            >
                * I usually reply within 24 hours
            </p>
        </div>
    )
}